#!/bin/bash

# Docker helper script for Parking CRUD App

set -e

MODE=${1:-prod}

case $MODE in
  dev|development)
    echo "🚀 Starting development environment..."
    docker compose -f docker-compose.dev.yml up --build
    ;;
  prod|production)
    echo "🚀 Starting production environment..."
    docker compose up --build
    ;;
  stop)
    echo "🛑 Stopping containers..."
    docker compose down
    docker compose -f docker-compose.dev.yml down
    ;;
  clean)
    echo "🧹 Cleaning up containers and volumes..."
    docker compose down -v
    docker compose -f docker-compose.dev.yml down -v
    ;;
  logs)
    SERVICE=${2:-app}
    echo "📋 Viewing logs for $SERVICE..."
    docker compose logs -f $SERVICE
    ;;
  *)
    echo "Usage: $0 [dev|prod|stop|clean|logs] [service]"
    echo ""
    echo "Commands:"
    echo "  dev, development  - Start development environment"
    echo "  prod, production  - Start production environment"
    echo "  stop              - Stop all containers"
    echo "  clean             - Stop and remove containers with volumes"
    echo "  logs [service]    - View logs (default: app)"
    exit 1
    ;;
esac

