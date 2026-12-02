# Genera los PDF del listado de Análisis a partir de listado.html:
#   descargas/problemas-funciones.pdf   (continuidad, derivabilidad y aplicaciones)
#   descargas/problemas-integrales.pdf  (integrales)
# Uso (desde la carpeta del proyecto):  powershell -ExecutionPolicy Bypass -File scripts\generar-pdf.ps1
# Requiere Microsoft Edge y Python (para el servidor local temporal).

$ErrorActionPreference = 'Stop'
$raiz = Split-Path -Parent $PSScriptRoot
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$perfil = Join-Path $env:TEMP 'edge-pdf-mates2'
$puerto = 8765
$pdfs = @(
  @{ serie = 'cd';  archivo = 'problemas-funciones.pdf' },
  @{ serie = 'int'; archivo = 'problemas-integrales.pdf' },
  @{ serie = 'alg'; archivo = 'problemas-algebra.pdf' }
)

New-Item -ItemType Directory -Force (Join-Path $raiz 'descargas') | Out-Null
$servidor = Start-Process -FilePath python -ArgumentList @('-m', 'http.server', $puerto) -WorkingDirectory $raiz -PassThru -WindowStyle Hidden
try {
  Start-Sleep -Seconds 2
  foreach ($pdf in $pdfs) {
    $salida = Join-Path $raiz "descargas\$($pdf.archivo)"
    if (Test-Path $salida) { Remove-Item -LiteralPath $salida }
    $argumentos = "--headless=new --disable-gpu --no-first-run --no-default-browser-check --user-data-dir=`"$perfil`" " +
      "--no-pdf-header-footer --virtual-time-budget=25000 --print-to-pdf=`"$salida`" http://localhost:$puerto/listado.html?serie=$($pdf.serie)"
    Start-Process -FilePath $edge -ArgumentList $argumentos -Wait -WindowStyle Hidden
    if (Test-Path $salida) { Write-Host "PDF generado: $salida" } else { Write-Error "No se ha podido generar $($pdf.archivo)." }
  }
}
finally {
  Stop-Process -Id $servidor.Id -ErrorAction SilentlyContinue
}
