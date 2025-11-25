# Cloud Run Deployment Guide

This guide explains how to deploy the token-tree application to Google Cloud Run.

## Prerequisites

1. **Google Cloud SDK**: Install and configure gcloud CLI
   ```bash
   gcloud auth login
   gcloud config set project YOUR_PROJECT_ID
   ```

2. **Enable required APIs**:
   ```bash
   gcloud services enable cloudbuild.googleapis.com
   gcloud services enable run.googleapis.com
   ```

3. **Set OPENAI_API_KEY**: You'll need your OpenAI API key
   ```bash
   export OPENAI_API_KEY="your-api-key-here"
   ```

## Quick Deployment

### Option 1: Using the deployment script

```bash
./deploy.sh [SERVICE_NAME] [REGION] [PROJECT_ID]
```

Example:
```bash
./deploy.sh token-tree us-central1 my-project-id
```

### Option 2: Manual deployment

```bash
gcloud run deploy token-tree \
    --source . \
    --region us-central1 \
    --platform managed \
    --allow-unauthenticated \
    --memory 512Mi \
    --cpu 1 \
    --timeout 300 \
    --max-instances 10 \
    --set-env-vars "OPENAI_API_KEY=your-api-key-here"
```

## Configuration Options

- **Memory**: Default is 512Mi. Increase if you encounter memory issues.
- **CPU**: Default is 1. Adjust based on your needs.
- **Timeout**: Default is 300 seconds (5 minutes). Increase for longer-running requests.
- **Max Instances**: Default is 10. Adjust based on expected traffic.

## Setting Environment Variables

After deployment, you can update environment variables:

```bash
gcloud run services update token-tree \
    --region us-central1 \
    --update-env-vars "OPENAI_API_KEY=your-new-key"
```

## Viewing Logs

```bash
gcloud run services logs read token-tree --region us-central1
```

## Getting the Service URL

```bash
gcloud run services describe token-tree \
    --region us-central1 \
    --format 'value(status.url)'
```

## Notes

- The Dockerfile uses a multi-stage build to compile the React frontend and then run the Python Flask backend.
- The application automatically uses the PORT environment variable set by Cloud Run.
- Make sure your OPENAI_API_KEY is set as an environment variable in Cloud Run.

