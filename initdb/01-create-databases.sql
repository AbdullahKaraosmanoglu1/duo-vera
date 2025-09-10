SELECT 'CREATE DATABASE ' || quote_ident(current_setting('SERVER_VERSION_NUM'))
WHERE false;

SELECT 'CREATE DATABASE ' || quote_ident(:'PLATFORM_DB')
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = :'PLATFORM_DB')\gexec

SELECT 'CREATE DATABASE ' || quote_ident(:'APPDATA_DB')
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = :'APPDATA_DB')\gexec