#!/bin/bash

# deploy_v2.sh - Robust deployment script
# Usage: ./deploy_v2.sh [SERVICE_NAME] [REGION] [PROJECT_ID]

set -e

# Find gcloud and add to PATH if not already there
if ! command -v gcloud &> /dev/null; then
    if [ -f "$HOME/google-cloud-sdk/bin/gcloud" ]; then
        export PATH="$HOME/google-cloud-sdk/bin:$PATH"
    elif [ -f "/usr/local/bin/gcloud" ]; then
        export PATH="/usr/local/bin:$PATH"
    fi
fi

# Configuration
SERVICE_NAME=${1:-"token-tree"}
REGION=${2:-"us-central1"}
PROJECT_ID=${3:-$(gcloud config get-value project 2>/dev/null)}

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${GREEN}Starting deployment for service: $SERVICE_NAME${NC}"

# 1. Check Project ID
if [ -z "$PROJECT_ID" ]; then
    echo -e "${RED}Error: PROJECT_ID not provided and gcloud project not set.${NC}"
    echo "Usage: ./deploy_v2.sh [SERVICE_NAME] [REGION] [PROJECT_ID]"
    exit 1
fi
echo -e "Project: ${GREEN}$PROJECT_ID${NC}"
echo -e "Region: ${GREEN}$REGION${NC}"

# 2. Check/Require OPENAI_API_KEY
# We DO NOT want to overwrite the key with empty string if it's not set in the shell.
# Strategy: If set in shell, use it. If not, try to keep existing? 
# gcloud run deploy --set-env-vars overwrites. 
# To be safe, we require it or ask user to confirm they want to use existing (by not passing --set-env-vars if empty, but we can't selectively set).
# Actually, gcloud run deploy has --update-env-vars which merges. But --set-env-vars replaces? No, --set-env-vars sets specific ones.
# Use --update-env-vars instead of --set-env-vars to avoid wiping others?
# But for a fresh deploy, we want to ensure it's there.

if [ -n "$OPENAI_API_KEY" ]; then
    echo -e "${GREEN}OPENAI_API_KEY is set in environment. Updating Cloud Run configuration.${NC}"
    ENV_VAR_ARG="--set-env-vars=OPENAI_API_KEY=$OPENAI_API_KEY"
else
    echo -e "${YELLOW}Warning: OPENAI_API_KEY is NOT set in current shell.${NC}"
    echo "If this is a first-time deployment or you need to update the key, please export it first."
    echo "If the service already has the key, it will be preserved if we don't overwrite it."
    # If we omit --set-env-vars OPENAI_API_KEY, it should preserve previous revision's env vars IF we are just updating image.
    # But for clarity, let's warn.
    ENV_VAR_ARG=""
fi

# 3. Submit Build to Cloud Build
# We use gcloud builds submit to ensure a fresh build in the cloud environment, using the Dockerfile.
echo -e "${YELLOW}Building container image with Cloud Build...${NC}"
IMAGE_TAG="gcr.io/$PROJECT_ID/$SERVICE_NAME:latest"

gcloud builds submit --tag "$IMAGE_TAG" . --project "$PROJECT_ID"

# 4. Deploy to Cloud Run
echo -e "${YELLOW}Deploying to Cloud Run...${NC}"

# Construct the deploy command
CMD="gcloud run deploy $SERVICE_NAME \
    --image $IMAGE_TAG \
    --region $REGION \
    --platform managed \
    --allow-unauthenticated \
    --memory 512Mi \
    --cpu 1 \
    --timeout 300 \
    --max-instances 10 \
    --project $PROJECT_ID"

if [ -n "$ENV_VAR_ARG" ]; then
    CMD="$CMD $ENV_VAR_ARG"
fi

echo "Running: $CMD"
$CMD

echo ""
echo -e "${GREEN}Deployment complete!${NC}"
SERVICE_URL=$(gcloud run services describe $SERVICE_NAME --region $REGION --format 'value(status.url)')
echo -e "Service URL: ${GREEN}$SERVICE_URL${NC}"

