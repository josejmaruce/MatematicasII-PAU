# Guarda los secretos del Worker en Cloudflare.
# Lo que escribes aquí va directamente a Cloudflare: no se guarda en ningún archivo ni se muestra en pantalla.
# Uso (desde cualquier carpeta):  powershell -ExecutionPolicy Bypass -File scripts\servidor\configurar.ps1
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

function Plano([Security.SecureString]$s) {
  $p = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)
  try { [Runtime.InteropServices.Marshal]::PtrToStringBSTR($p) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($p) }
}
function Poner([string]$nombre, [string]$valor) {
  Write-Host "Guardando $nombre en Cloudflare..."
  $valor | npx --yes wrangler@4 secret put $nombre | Out-Null
  if ($LASTEXITCODE -ne 0) { throw "No se pudo guardar $nombre" }
}

Write-Host ''
Write-Host 'Configuración del servidor de la Práctica'
Write-Host '-----------------------------------------'
$token = Plano (Read-Host 'Pega la clave (token) de GitHub y pulsa Intro' -AsSecureString)
$usuario = Read-Host 'Usuario del panel del profesor [josej.maruce]'
if (-not $usuario) { $usuario = 'josej.maruce' }
$pass = Plano (Read-Host 'Contraseña del panel del profesor' -AsSecureString)
if (-not $token -or -not $pass) { throw 'Falta la clave de GitHub o la contraseña.' }

# Clave aleatoria para firmar las sesiones del profesor (no hace falta conocerla).
$bytes = New-Object byte[] 48
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
$firma = [Convert]::ToBase64String($bytes)

Poner 'GITHUB_TOKEN' $token
Poner 'PROF_USUARIO' $usuario
Poner 'PROF_PASSWORD' $pass
Poner 'TOKEN_SECRET' $firma
$token = $null; $pass = $null; $firma = $null

Write-Host ''
Write-Host 'Listo. Ya puedes cerrar esta ventana y avisar en el chat.'
