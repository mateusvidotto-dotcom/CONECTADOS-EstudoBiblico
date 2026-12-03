@echo off
setlocal
chcp 65001 >nul
set "PACKAGE=%~dp0"
echo.
echo ===============================================
echo  CONECTADOS OMEGA - INSTALACAO LOCAL
echo ===============================================
echo.
set /p TARGET=Digite o caminho completo da pasta local do CONECTADOS: 
if "%TARGET%"=="" (
  echo Nenhuma pasta foi informada.
  pause
  exit /b 2
)
py -3 "%PACKAGE%scripts\instalar_omega.py" --target "%TARGET%"
if errorlevel 1 (
  echo.
  echo A instalacao foi interrompida. Leia a mensagem acima e o manual.
  pause
  exit /b 1
)
echo.
echo Instalacao concluida. Execute agora scripts\validar_omega.py conforme o manual.
pause
endlocal
