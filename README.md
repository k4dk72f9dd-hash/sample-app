# Parking CRUD App

A full-stack application built with TypeScript, Prisma, GraphQL, and AWS Lambda for managing parking entities.

## Features

- ✅ TypeScript for type safety
- ✅ Prisma ORM with PostgreSQL
- ✅ GraphQL API with Apollo Server
- ✅ AWS Lambda integration
- ✅ GraphQL CodeGen for automatic type generation
- ✅ Full CRUD operations for Parking entity
- ✅ Dockerized with PostgreSQL container

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- AWS account (for Lambda deployment)

## Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Set up environment variables:**

   ```bash
   cp .env.example .env
   ```

   Update `.env` with your PostgreSQL connection string:

   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/parking_db?schema=public"
   ```

3. **Run Prisma migrations:**

   ```bash
   npm run prisma:migrate
   ```

4. **Generate Prisma Client:**

   ```bash
   npm run prisma:generate
   ```

5. **Generate GraphQL types:**

   ```bash
   npm run codegen
   ```

6. **Build the project:**
   ```bash
   npm run build
   ```

## Development

### Using Docker (Recommended)

**Production mode:**

```bash
docker compose up --build
# Or use the helper script:
./docker-start.sh prod
```

**Development mode (with hot reload):**

```bash
docker compose -f docker-compose.dev.yml up --build
# Or use the helper script:
./docker-start.sh dev
```

The GraphQL playground will be available at `http://localhost:4000`

**Note:** The first time you run the development environment, it will automatically create and run database migrations. On subsequent runs, it will only apply pending migrations.

### Local Development (without Docker)

Run the local development server:

```bash
npm run dev
```

The GraphQL playground will be available at `http://localhost:4000`

## GraphQL Schema

### Queries

- `getAllParkings`: Get all parking entities
- `getParkingById(id: ID!)`: Get a parking by ID

### Mutations

- `createParking(input: CreateParkingInput!)`: Create a new parking
- `updateParking(id: ID!, input: UpdateParkingInput!)`: Update an existing parking
- `deleteParking(id: ID!)`: Delete a parking

## AWS Lambda Deployment

The Lambda handler is located at `src/lambda.ts`. To deploy:

1. Build the project:

   ```bash
   npm run build
   ```

2. Package and deploy using AWS SAM, Serverless Framework, or AWS CDK.

Example with AWS SAM:

```yaml
# template.yaml
Resources:
  ParkingGraphQLApi:
    Type: AWS::Serverless::Function
    Properties:
      Handler: dist/lambda.graphqlHandler
      Runtime: nodejs18.x
      Events:
        ApiEvent:
          Type: Api
          Properties:
            Path: /graphql
            Method: post
```

### GitLab CI / Automated deployment

This repository includes a GitLab CI pipeline (`.gitlab-ci.yml`) and a local helper `deploy.sh` to build and deploy the Lambda function.

Required GitLab CI variables (set in GitLab > Settings > CI/CD > Variables):
- `AWS_ACCESS_KEY_ID` : AWS credentials with permissions to update Lambda
- `AWS_SECRET_ACCESS_KEY` : AWS secret key
- `AWS_REGION` : AWS region (e.g. `us-east-1`)
- `LAMBDA_FUNCTION_NAME` : The existing Lambda function name to update

How it works:
- The `build` job installs dependencies, runs `npm run build`, and packages a `function.zip` containing `dist/` and `node_modules/`.
- The `deploy` job uses `aws lambda update-function-code` to upload `function.zip` to the function named by `LAMBDA_FUNCTION_NAME`.

If you prefer deploying via AWS SAM/CloudFormation, you can adapt `.gitlab-ci.yml` to run `sam build` and `sam deploy` (you'll need to provide an S3 bucket and set additional permissions).

Local deploy:

1. Ensure AWS CLI is configured locally (via `aws configure` or env vars).
2. Run:

```bash
AWS_REGION=us-east-1 LAMBDA_FUNCTION_NAME=my-function ./deploy.sh
```

Notes and caveats:
- The CI assumes a Lambda function already exists (it will update code). To create the function via CloudFormation/SAM, add an S3 bucket and `sam deploy` steps.
- Ensure runtime / dependencies are compatible with `nodejs18.x` and that runtime deps (including `@prisma/client`) are available in `dependencies` at runtime.


## Project Structure

```
.
├── prisma/
│   └── schema.prisma          # Prisma schema definition
├── src/
│   ├── schema.graphql         # GraphQL schema
│   ├── resolvers.ts           # GraphQL resolvers
│   ├── context.ts             # GraphQL context
│   ├── types.ts               # TypeScript types
│   ├── server.ts              # Apollo Server setup
│   ├── lambda.ts              # AWS Lambda handler
│   ├── index.ts               # Local development server
│   └── generated/
│       └── graphql.ts         # Generated GraphQL types (from CodeGen)
├── Dockerfile                 # Production Docker image
├── Dockerfile.dev            # Development Docker image
├── docker-compose.yml        # Production Docker Compose configuration
├── docker-compose.dev.yml    # Development Docker Compose configuration
├── .dockerignore             # Docker ignore patterns
├── codegen.yml               # GraphQL CodeGen configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

## Docker Commands

**Using helper script:**

- `./docker-start.sh dev` - Start development environment
- `./docker-start.sh prod` - Start production environment
- `./docker-start.sh stop` - Stop all containers
- `./docker-start.sh clean` - Stop and remove containers with volumes (clears database)
- `./docker-start.sh logs [service]` - View logs (default: app)

**Direct docker compose commands:**

- `docker compose up` - Start production containers
- `docker compose up --build` - Build and start production containers
- `docker compose -f docker-compose.dev.yml up` - Start development containers
- `docker compose down` - Stop and remove containers
- `docker compose down -v` - Stop and remove containers with volumes (clears database)
- `docker compose logs -f app` - View application logs
- `docker compose logs -f postgres` - View database logs

## Scripts

- `npm run build` - Build TypeScript and generate Prisma client
- `npm run dev` - Start development server with hot reload
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio
- `npm run codegen` - Generate GraphQL types
- `npm run codegen:watch` - Watch mode for CodeGen

## License

ISC
