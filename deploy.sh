#!/usr/bin/env bash
set -euo pipefail

# Simple deploy helper that builds and updates an existing Lambda function using AWS CLI.
# Usage: AWS_REGION=us-east-1 LAMBDA_FUNCTION_NAME=my-func ./deploy.sh

if [ -z "${LAMBDA_FUNCTION_NAME:-}" ]; then
  echo "Please set LAMBDA_FUNCTION_NAME environment variable"
  exit 1
fi

if [ -z "${AWS_REGION:-}" ]; then
  AWS_REGION="us-east-1"
fi

echo "Installing dependencies and building..."
npm ci
npm run build
npm ci --production --omit=dev

echo "Packaging artifact..."
zip -r function.zip dist node_modules package.json

echo "Updating Lambda function: $LAMBDA_FUNCTION_NAME in region $AWS_REGION"
aws sts get-caller-identity
aws lambda update-function-code --function-name "$LAMBDA_FUNCTION_NAME" --zip-file fileb://function.zip --region "$AWS_REGION"

echo "Deploy finished."
