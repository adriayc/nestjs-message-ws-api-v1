MESSAGE WEBSOCKET API (NestJS, Postgress with TypeORM, JWT and WebSocket)

* Inicializar la app (Backend)
    - Instalar el Nest CLI
        $ npm install -g @nestjs/cli

        Yarn compatible con corepack
        $ corepack enable
    - Crear la app
        $ nest new websocket-server
            > ? Which package manager would you ❤️  to use?
            > yarn
        $ cd ws-server

        Actualizar a Yarn 4
        $ corepack enable
        $ yarn set version stable
        $ yarn -v

        Crear o editar .yarnrc.yml
        ```yaml
        nodeLinker: node-modules
        ```

        Reinstalar
        $ yarn install

        Ejecutar el projecto
        $ yarn run start
        $ yarn start:dev

    - Postgres (Docker)
        + Run commands
            $ docker compose up -d  // Construir, re-crear, inicializar todo los servicios

    - Instalar dependencias
        + Configuración vars
            $ yarn add @nestjs/config
        + TypeORM (Postgres)
            $ yarn add @nestjs/typeorm typeorm pg
        + Validation (DTOs)
            $ yarn add class-validator class-transformer
        + BCrypt (Hash)
            $ yarn add bcrypt
        + Passport (authentication) and JWT token
            $ yarn add @nestjs/passport passport
            $ yarn add @nestjs/jwt passport-jwt
        + Joi (Validation Schema)
            $ yarn add joi
        + WebSockets
            $ yarn add @nestjs/websockets @nestjs/platform-socket.io
        + Socket.io
            $ yarn add socket.io

    - Eliminar dependencias
        + Pritter, Eslint-Config-Prettier Eslint-Plugin-Prettier (OPTIONAL)
            $ yarn remove prettier eslint-config-prettier eslint-plugin-prettier

    - Nest CLI
        + Crear un nuevo resource (sin archivos de prueba)
            $ nest g res auth --no-spec
                > ? What transport layer do you use? REST API
                > ? Would you like to generate CRUD entry points? (Y/n) y
        + Crear un nuevo guard (sin archivos de test y no genera un folder)
            $ nest g gu auth/guards/userRole --no-spec --flat
        + Crear un nuevo decorator (sin archivos de test y no genera un folder)
            $ nest g d auth/decorators/roleProtected --no-spec --flat
        + Crear un nuevo resource (sin archivo de test)
            $ nest g res messageWs --no-spec
                > ? What transport layer do you use? WebSockets
                > ? Would you like to generate CRUD entry points? (Y/n) n

    - TablePlus
        + Create new connection for Postgres DB (Click '+' | New Connection)
            > Name: Message WebSocket API
            > PostgreSQL
            > DB host/socket: localhost                 > Post: 5432 (by default)
            > DB's user: postgres (by default)          > Password: {{POSTGRES_PASSWORD}} (.env file)
            > DB's name: {{POSTGRES_DB}} (.env file)
            CLick 'Test' | 'Save' | 'Connect'


    - Postman
        + Crete a new Workspace (Click "New" | "Workspace" > "Blank workspace")
            > Name: "Ax2CDev"
              Click "Create"
        + Create a new collection (Click "+" | "Blank collection")
            > Name: "nestjs-car-dealership-api"

        + HTTP requests
          * User (Click "..." > Add folder > Name: "User")
              - Create User
                  > POST: http://localhost:3000/api/auth/register                                 Click "Send"
                      > Body | raw (JSON)
                          {
                              "email": "adriano@mail.com",
                              "password": "Secret123",
                              "fullName": "adriano ayala"
                          }
              - Login User
                  > POST: http://localhost:3000/api/auth/login                                    Click "Send"
                      > Body | raw (JSON)
                          {
                              "email": "adriano@mail.com",
                              "password": "secret123",
                          }
              - Logout User
                  > DELETE: http://localhost:3000/api/auth/logut                                  Click "Send"
                      > Auth > Type: {{BEARER_TOKEN}}
          * Message WS (Click "..." > Add folder > Name: "MessageWS")
              - Response Socket.io
                  > DELETE: http://localhost:3000/socket.io/socket.io.js                          Click "Send"


* Inicializar la app (FrontEnd)
  - Crear la app (VITE)
      $ yarn create vite
        > Project name: ws-client
        > Select a framework: Vanilla
        > Select a variant: TypeScript
        > Install with yarn and start now? Yes

      $ cd ws-client
      $ yarn        // Install dependencies
      $ yarn dev    // Run app

      Open browse:
        URL: http://localhost:5173/
  - Instalar dependencias
      + Socket.io client
          $ yarn add socket.io-client
