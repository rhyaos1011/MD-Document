@echo off
rem Create folders from the table in mkfolder.md (same folder as this script).
rem Usage: mkfolder.bat [destination]   (default: "output" next to this script)
rem Keep this file ASCII only. mkfolder.md is UTF-8.
setlocal DisableDelayedExpansion

set "SRC=%~dp0mkfolder.md"
set "DEST=%~1"
if not defined DEST set "DEST=%~dp0output"

if not exist "%SRC%" (
    echo ERROR: not found: "%SRC%"
    exit /b 1
)

for /f "tokens=2 delims=:." %%P in ('chcp') do set "OLDCP=%%P"
chcp 65001 >nul

set /a OK=0, NG=0
rem Skip the title, headings and table header (first 6 lines).
for /f "usebackq skip=6 tokens=1-3 delims=|" %%A in ("%SRC%") do call :make "%%A" "%%B" "%%C"

chcp %OLDCP% >nul
echo Done: %OK% folders, %NG% errors. Destination: "%DEST%"
if %NG% gtr 0 exit /b 1
exit /b 0

:make
rem Each cell has one space on both sides: remove them.
set "L1=%~1"
set "L2=%~2"
set "L3=%~3"
set "TARGET=%DEST%\%L1:~1,-1%\%L2:~1,-1%\%L3:~1,-1%"
if not exist "%TARGET%\" mkdir "%TARGET%"
if exist "%TARGET%\" (set /a OK+=1) else (set /a NG+=1)
exit /b 0
