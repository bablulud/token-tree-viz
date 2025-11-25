#!/bin/bash

# Cloud Run deployment script for token-tree
# Usage: ./deploy.sh [SERVICE_NAME] [REGION] [PROJECT_ID]

set -e

# Configuration
SERVICE_NAME=${1:-"token-tree"}
REGION=${2:-"us-central1"}
PROJECT_ID=${3:-$(gcloud config get-value project 2>/dev/null)}

if [ -z "$PROJECT_ID" ]; then
    echo "Error: PROJECT_ID not provided and gcloud project not set."
    echo "Usage: ./deploy.sh [SERVICE_NAME] [REGION] [PROJECT_ID]"
    echo "Or set your gcloud project: gcloud config set project YOUR_PROJECT_ID"
    exit 1
fi

echo "Deploying to Cloud Run..."
echo "Project: $PROJECT_ID"
echo "Service: $SERVICE_NAME"
echo "Region: $REGION"
echo ""

# Check if OPENAI_API_KEY is set
if [ -z "$OPENAI_API_KEY" ]; then
    echo "Warning: OPENAI_API_KEY environment variable is not set."
    echo "You'll need to set it in Cloud Run after deployment."
    echo ""
fi

# Build and deploy to Cloud Run
gcloud run deploy "$SERVICE_NAME" \
    --source . \
    --region "$REGION" \
    --platform managed \
    --allow-unauthenticated \
    --memory 512Mi \
    --cpu 1 \
    --timeout 300 \
    --max-instances 10 \
    --set-env-vars "OPENAI_API_KEY=${OPENAI_API_KEY:-}" \
    --project "$PROJECT_ID"

echo ""
echo "Deployment complete!"
echo "Get the service URL with:"
echo "  gcloud run services describe $SERVICE_NAME --region $REGION --format 'value(status.url)'"

