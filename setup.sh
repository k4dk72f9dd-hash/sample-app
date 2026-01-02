#!/bin/bash

echo "🚀 Setting up Parking CRUD App..."

# Check if .env exists
if [ ! -f .env ]; then
  echo "📝 Creating .env file from .env.example..."
  cp .env.example .env
  echo "⚠️  Please update .env with your database connection string"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma Client
echo "🔧 Generating Prisma Client..."
npm run prisma:generate

# Run migrations (optional - uncomment if you want to run migrations automatically)
# echo "🗄️  Running database migrations..."
# npm run prisma:migrate

# Generate GraphQL types
echo "📝 Generating GraphQL types..."
npm run codegen

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env with your PostgreSQL connection string"
echo "2. Run: npm run prisma:migrate"
echo "3. Run: npm run dev (for local development)"
echo "4. Run: npm run build (for production build)"

