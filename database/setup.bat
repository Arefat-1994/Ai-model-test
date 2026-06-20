@echo off
set PGPASSWORD=arefat
set PSQL=C:\Progra~1\PostgreSQL\18\bin\psql.exe

echo [1/3] Testing connection...
%PSQL% -U postgres -h 127.0.0.1 -f "%~dp0create_db.sql"
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Cannot connect to PostgreSQL. Check password.
    pause
    exit /b 1
)

echo [2/3] Creating database modeltest...
%PSQL% -U postgres -h 127.0.0.1 -c "CREATE DATABASE modeltest;"

echo [3/3] Running schema...
%PSQL% -U postgres -h 127.0.0.1 -d modeltest -f "%~dp0init.sql"

echo Done! Database modeltest is ready.
pause
