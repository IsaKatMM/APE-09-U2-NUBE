# Sistema de Gestión Odontológico — APE N.° 9 (Docker Multi-stage & Compose)

API REST en Node.js/Express conectada a PostgreSQL, empaquetada con Dockerfile multi-stage y orquestada con Docker Compose sobre AWS EC2 (Amazon Linux 2023).

## Arquitectura
- **api**: Node.js 20 Alpine (multi-stage, usuario no-root `appuser`, puerto `3000`).
- **db**: PostgreSQL 16 Alpine (persistencia con volumen `pgdata`).
- **Red**: `odonto_net` (driver `bridge`).

## Cómo reproducir
1. Clonar el repositorio:
   git clone https://github.com/IsaKatMM/APE-09-U2-NUBE.git
   cd APE-09-U2-NUBE
2. Crear el archivo `.env` en la raíz con las variables: APP_NAME, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT y APP_PORT.
3. Construir la imagen multi-stage:
   docker build -f Dockerfile -t odonto-api:multistage .
4. Levantar los servicios:
   docker compose up -d
5. Probar endpoints:
   - GET http://localhost:3000/
   - GET http://localhost:3000/citas
   - POST http://localhost:3000/citas

## Optimización de imagen
- `odonto-api:single` (`Dockerfile.single`): **1.13 GB**
- `odonto-api:multistage` (`Dockerfile`): **139 MB** (~87.7% de reducción)
