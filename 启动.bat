@echo off
setlocal EnableExtensions EnableDelayedExpansion
title Petalwake v2 - 本地服务器

rem ==============================================================
rem  Petalwake v2 一键启动
rem  作用: 启动本地静态服务器 [必须走 HTTP], 直接双击 index.html 是打不开的
rem        并自动用默认浏览器打开游戏
rem  用法: 双击本文件            端口 6280
rem        启动.bat 7000        指定端口
rem  停止: 在这个黑窗口里按 Ctrl + C
rem ==============================================================

rem ---------- 1. 找到游戏目录(平铺布局或 petalwake-2 子目录都支持) ----------
set "HERE=%~dp0"
set "GAME="
if exist "%HERE%petalwake-2\tools\serve.py" set "GAME=%HERE%petalwake-2"
if not defined GAME if exist "%HERE%tools\serve.py" set "GAME=%HERE%"
if not defined GAME goto :no_game

rem ---------- 2. 找 Python(优先 py 启动器, 再试 python) ----------
set "PY="
where py >nul 2>nul && set "PY=py -3"
if not defined PY (
  where python >nul 2>nul && set "PY=python"
)
if not defined PY goto :no_python
%PY% -c "import sys" >nul 2>nul
if errorlevel 1 goto :no_python
for /f "delims=" %%V in ('%PY% -c "import sys;print(sys.version.split()[0])" 2^>nul') do set "PYVER=%%V"

rem ---------- 3. 端口: 命令行参数, 否则 6280 ----------
set "PORT=%~1"
if "%PORT%"=="" set "PORT=6280"
set "BAD="
for /f "delims=0123456789" %%A in ("%PORT%") do set "BAD=1"
if defined BAD (
  echo [提示] "%PORT%" 不是端口号, 改用 6280。
  set "PORT=6280"
)
set "PORT0=!PORT!"
set /a TRIES=0

rem ---------- 4. 端口占用检查: 已在本机跑的 Petalwake 就直接开浏览器 ----------
:port_check
set "BUSY=0"
netstat -ano | findstr /c:":!PORT! " | findstr /i "LISTENING" >nul 2>nul
if not errorlevel 1 set "BUSY=1"
if "!BUSY!"=="0" goto :launch
powershell -NoProfile -ExecutionPolicy Bypass -Command "try{ $r=Invoke-WebRequest -UseBasicParsing -TimeoutSec 3 'http://127.0.0.1:!PORT!/'; if($r.Content -match 'Petalwake'){exit 0}else{exit 1} }catch{exit 1}" >nul 2>nul
if not errorlevel 1 goto :already_running
set /a TRIES+=1
if !TRIES! GEQ 10 goto :all_busy
set /a PORT+=1
goto :port_check

:already_running
echo Petalwake 已经在端口 !PORT! 上运行, 直接打开浏览器。
start "" "http://127.0.0.1:!PORT!/"
echo.
echo 如果没弹出窗口, 手动打开: http://127.0.0.1:!PORT!/
ping -n 4 127.0.0.1 >nul
exit /b 0

:all_busy
echo [错误] 从 !PORT0! 起连续 10 个端口都被别的程序占用。
echo        换个端口再试, 例如:  启动.bat 7100
echo.
pause
exit /b 1

rem ---------- 5. 起服务器 + 1.2 秒后自动开浏览器 ----------
:launch
echo ==============================================================
echo   Petalwake v2  本地预览
echo --------------------------------------------------------------
echo   游戏目录 : %GAME%
echo   Python   : %PY%  [版本 !PYVER!]
echo   访问地址 : http://127.0.0.1:!PORT!/
echo   停止方式 : 按 Ctrl + C
echo ==============================================================
echo.
echo 正在启动服务器, 浏览器马上自动打开...
start "" /b powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command "Start-Sleep -Milliseconds 1200; Start-Process 'http://127.0.0.1:!PORT!/'"
cd /d "%GAME%"
%PY% tools\serve.py !PORT!
set "CODE=!ERRORLEVEL!"
echo.
if not "!CODE!"=="0" echo [错误] 服务器异常退出, 代码 !CODE!。若是"Address already in use", 请换端口: 启动.bat 7100
if "!CODE!"=="0" echo 服务器已停止。
echo.
pause
exit /b !CODE!

rem ---------- 错误出口 ----------
:no_game
echo [错误] 没找到 tools\serve.py, 这文件必须和游戏在一起。
echo        把 启动.bat 放到游戏根目录(有 index.html 和 tools 的那一层),
echo        或者放在 petalwake-2 文件夹的旁边。
echo.
pause
exit /b 1

:no_python
echo [错误] 没找到可用的 Python。
echo        到 https://www.python.org/downloads/ 装一个(Python 3.7+), 安装时勾上
echo        "Add python.exe to PATH", 然后重新双击本文件。
echo        只想看游戏的话也可以直接访问线上版: https://petalwake.non.io/v2
echo.
pause
exit /b 1
