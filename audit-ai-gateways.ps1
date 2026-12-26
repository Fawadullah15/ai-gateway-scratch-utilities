$ErrorActionPreference = 'SilentlyContinue'
$lines = New-Object System.Collections.Generic.List[string]
function Add-Line([string]$s) { $lines.Add($s) }
function Get-HttpStatus([string]$Url) {
    try {
        $r = Invoke-WebRequest -Uri $Url -Method Get -TimeoutSec 4 -UseBasicParsing
        return [string]$r.StatusCode
    } catch {
        if ($_.Exception.Response -and $_.Exception.Response.StatusCode) {
            return [string][int]$_.Exception.Response.StatusCode
        }
        return 'NOT_REACHABLE'
    }
}

Add-Line 'LOCAL AI GATEWAY AUDIT (read-only)'
Add-Line ('Date: ' + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'))
Add-Line ('Computer: ' + $env:COMPUTERNAME)
Add-Line ('User profile: ' + $env:USERPROFILE)
Add-Line ''

Add-Line 'RUNTIMES'
try { Add-Line ('Node: ' + (node --version 2>&1 | Select-Object -First 1)) } catch { Add-Line 'Node: NOT_FOUND' }
try { Add-Line ('npm: ' + (npm --version 2>&1 | Select-Object -First 1)) } catch { Add-Line 'npm: NOT_FOUND' }
foreach ($cmd in @('claude','omniroute','freellmapi')) {
    $c = Get-Command $cmd -ErrorAction SilentlyContinue
    if ($c) { Add-Line ($cmd + ': ' + $c.Source) } else { Add-Line ($cmd + ': NOT_ON_PATH') }
}
Add-Line ''

Add-Line 'LOCAL ENDPOINTS (no credentials sent)'
foreach ($url in @('http://127.0.0.1:3001/','http://127.0.0.1:3001/v1/models','http://127.0.0.1:20128/','http://127.0.0.1:20128/v1/models')) {
    Add-Line ($url + ' => ' + (Get-HttpStatus $url))
}
Add-Line ''

Add-Line 'PORT OWNERS'
foreach ($port in @(3001,20128)) {
    $owners = Get-NetTCPConnection -State Listen -LocalPort $port | Select-Object -ExpandProperty OwningProcess -Unique
    if ($owners) {
        foreach ($pidValue in $owners) {
            $proc = Get-CimInstance Win32_Process -Filter "ProcessId = $pidValue"
            Add-Line ("Port {0}: PID {1}, {2}" -f $port,$pidValue,$proc.Name)
        }
    } else { Add-Line ("Port {0}: NOT_LISTENING" -f $port) }
}
Add-Line ''

Add-Line 'KNOWN INSTALL FOLDERS'
$desktop = Join-Path $env:USERPROFILE 'Desktop'
$roots = @(
    (Join-Path $desktop 'mIN'),
    (Join-Path $desktop 'freellmapi-main'),
    (Join-Path $desktop 'FreeLLMAPI'),
    (Join-Path $desktop 'OmniRoute-release-v3.8.53'),
    (Join-Path $desktop 'OmniRoute')
)
foreach ($root in $roots) {
    if (Test-Path $root) {
        Add-Line ('FOUND: ' + $root)
        foreach ($file in @('package.json','package-lock.json','freellmapi.config.json','.env.example')) {
            $p = Join-Path $root $file
            if (Test-Path $p) {
                if ($file -eq 'package.json') {
                    try {
                        $pkg = Get-Content $p -Raw | ConvertFrom-Json
                        Add-Line ('  ' + $file + ': name=' + $pkg.name + '; version=' + $pkg.version + '; engines=' + ($pkg.engines | ConvertTo-Json -Compress))
                    } catch { Add-Line ('  ' + $file + ': present, parse failed') }
                } else { Add-Line ('  ' + $file + ': present') }
            }
        }
        $launchers = Get-ChildItem -Path $root -File -ErrorAction SilentlyContinue | Where-Object { $_.Extension -in @('.bat','.cmd','.ps1') }
        foreach ($f in $launchers) { Add-Line ('  launcher: ' + $f.Name + ' (' + $f.Length + ' bytes)') }
    }
}
Add-Line ''

Add-Line 'CLAUDE CODE SETTINGS (values hidden)'
$settingsPath = Join-Path $env:USERPROFILE '.claude\settings.json'
if (Test-Path $settingsPath) {
    try {
        $settings = Get-Content $settingsPath -Raw | ConvertFrom-Json
        if ($settings.env) {
            foreach ($prop in $settings.env.PSObject.Properties) {
                $value = [string]$prop.Value
                if ($prop.Name -match 'KEY|TOKEN|SECRET|PASSWORD') { $value = '[REDACTED]' }
                Add-Line ('  ' + $prop.Name + '=' + $value)
            }
        } else { Add-Line '  No env object found.' }
        Add-Line '  JSON: VALID'
    } catch { Add-Line '  JSON: INVALID' }
} else { Add-Line '  settings.json: NOT_FOUND' }
Add-Line ''
Add-Line 'No files were changed. No API keys or token values were printed.'

$report = Join-Path $desktop 'ai-gateway-audit.txt'
$lines | Set-Content -Path $report -Encoding UTF8
$lines | ForEach-Object { Write-Output $_ }
Write-Output ''
Write-Output ('Report saved to: ' + $report)
