## Requirements

- Node.js
- npm
- mongodb

## Environment variables

```bash
PORT= # The port number on which the server will run

MONGODB_URI= # The connection string for the MongoDB database

CORS_ORIGIN= # The allowed origin for CORS requests

THROTTLE_TTL= # Time to live for throttling in seconds
THROTTLE_LIMIT= # The maximum number of requests allowed in the throttle window
THROTTLE_BLOCK_DURATION= # The duration to block requests after exceeding the limit in seconds
```

## Installation and Usage

1. Configure the environment variables

- Create a .env file in the root directory of the project and set the environment variables according to your configuration.

2. Add the database certificate

- Create a ca.pem file in the root directory of the project and add the database certificate.

3. Install dependencies

```bash
npm install
```

4. Run the project on development mode

```bash
npm run start:dev
```

5. Run the project on production mode

```bash
npm run start:prod
```

6. Run the project on test mode

```bash
npm run test
```

### Other scripts

- `npm run build`: Compiles the project.
- `npm run format`: Formats the code using ESLint and Prettier.
- `npm run test:e2e`: Runs end-to-end (e2e) tests.

## Technologies & Tools

- NestJS

## Project File Structure

```bash
NEST-API/
│── src/
│   ├── commom/
│   │   ├── index.ts/
│   │   ├── swagger.doc.ts/
│   ├── configs/
│   │   ├── index.ts/
│   │   ├── mongoose.config.ts/
│   ├── app.controller.spec.ts/
│   ├── app.controller.ts/
│   ├── app.module.ts/
│   ├── app.service.ts/
│   ├── main.ts/
```

## API Documentation (Swagger)

- URL: http://localhost:3000/api#/

## Terms of use

This project is the exclusive property of Nitech Digital. Access to it is restricted to internal members of the development team.

- Distribution, modification or external use without authorization from Nitech Digital is not permitted.

- The source code and associated resources are confidential and protected by copyright laws.
