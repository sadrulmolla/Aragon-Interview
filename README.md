<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project Structure

```
.
├── backend/          # NestJS backend application
├── frontend/         # Frontend application (to be added)
└── docker-compose.yml # PostgreSQL database setup
```

## Backend Setup

### Prerequisites

- Node.js (v18 or higher)
- Docker (for PostgreSQL database)

### Installation

1. Navigate to the backend directory:
```bash
$ cd backend
$ npm install
```

### Database Setup

This project uses PostgreSQL as the database. You can set it up using Docker:

#### Using Docker (Recommended)

1. Make sure Docker is installed and running on your machine.

2. Start the PostgreSQL container (from project root):
```bash
$ docker-compose up -d
```

3. Create a `.env` file in the `backend` directory with the following variables:
```env
POSTGRESQL_DB_HOST=localhost
POSTGRESQL_DB_PORT=5432
POSTGRESQL_DB_USERNAME=aragon_user
POSTGRESQL_DB_PASSWORD=aragon_password
POSTGRESQL_DB_NAME=aragon_db
PORT=3000
NODE_ENV=development
```

#### Alternative: Local PostgreSQL Installation

If you prefer to install PostgreSQL locally:

1. Install PostgreSQL on your system
2. Create a database named `aragon_db`
3. Update the `.env` file with your local PostgreSQL credentials

The database connection is configured using TypeORM and will automatically create tables in development mode (`synchronize: true`).

## Compile and run the backend

```bash
# Navigate to backend directory
$ cd backend

# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# Navigate to backend directory
$ cd backend

# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Frontend Setup

The frontend is a React + TypeScript application built with Vite.

### Prerequisites

- Node.js (v18 or higher)
- Backend API running (see Backend Setup above)

### Installation

1. Navigate to the frontend directory:
```bash
$ cd frontend
$ npm install
```

2. Create a `.env` file:
```env
VITE_API_URL=http://localhost:3000
```

### Development

```bash
$ cd frontend
$ npm run dev
```

The frontend will be available at `http://localhost:5173`

### Build

```bash
$ cd frontend
$ npm run build
```

## Features

### Backend
- ✅ RESTful API with NestJS
- ✅ PostgreSQL database with TypeORM
- ✅ CRUD operations for boards and tasks
- ✅ Database-level uniqueness constraints
- ✅ Form validation and error handling
- ✅ Logging and error handling

### Frontend
- ✅ High-fidelity Kanban board UI
- ✅ Create, read, update, and delete boards
- ✅ Create, read, update, and delete tasks
- ✅ Form validations
- ✅ Responsive design for all devices
- ✅ Hover states for interactive elements
- ✅ State management with React hooks
- ✅ No external component libraries

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
