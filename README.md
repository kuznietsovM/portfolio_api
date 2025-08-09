# Memory Storage API

## Tech-stack

* **Node.js**
* **NestJS**
* **TypeScript**
* **PostrgeSQL**
* **Sequelize**
* **Redis**
* **Docker**
* **Multer**

## Requirements for running the application

* Node.js 22
* yarn/npm
* Docker

## Dependencies installation 
```bash
yarn install
```
OR
```bash
npm install
```

## ENVs

Example of the .env file is in the root directory. You are able to edit them if necessary.

| ENV                          | Description                      | Default value     |
| :-----------                 | :----------------------------    | :---------------- |
| `PORT`                       | Port for an app                  | `3000`            |
| `STORAGE_HOST`               | A host for image's storage       | `http://localhost:3000`               |
| `DB_HOST`                    | Host for a database              | `-`               |
| `DB_PORT`                    | Port for a database              | `-`               |
| `DB_USERNAME`                | Database username                | `-`               |
| `DB_PASSWORD`                | Database password                | `-`               |
| `DB_DATABASE`                | Database name                    | `portfolio`       |
| `JWT_SECRET`                 | Secret JWT key                   | *random 64 bytes* |
| `ACCESS_EXPIRE_TIME_SECONDS` | Expiration time for access token | `900` (15 minutes)|
| `REFRESH_EXPIRE_TIME_SECONDS`| Expiration time for refresh token| `864000` (10 days)|
| `REDIS_HOST`                 | Host for Redis                   | `redis`           |
| `REDIS_PORT`                 | Port for Redis                   | `6379`            |

## App launch

1.  **Build:**
    ```bash
    docker-compose build
    ```
2.  **Run**
    ```bash
    docker-compose up -d
    ```
3.  **Run migration**
    ```bash
      yarn run migration:run
    ```

## Docs
After successful launch, swagger documentation will be avaliable on `http://localhost:3000/docs`.

## Structure

The project follows a modular architecture based on the NestJS framework.
All of them are stored in the `src` directory.

```
.
 src
  ├── common          # Common classes and functions (swagger, interceptors, filters, dtos)             
  ├── config          # Configuration
  ├── database        # Makes connection with database, stores migration files
  ├── modules         # Buisness logic modules
  │   ├── auth
  │   ├── comments
  │   ├── files
  │   ├── images
  │   ├── portfolios
  │   └── users
  ├── redis           # Makes connection with redis
  ├── app.module.ts   # Main module
  └── main.ts         # Application entrypoint
```