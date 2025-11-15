# Google App Engine Simple Project

A simple Express.js web application designed to run on Google App Engine.

## Features

- Simple Express.js web application
- Interactive form to greet users
- Health check endpoint
- Modern, responsive UI

## Prerequisites

- Node.js 18 or higher
- npm (Node Package Manager)
- Google Cloud SDK installed
- A Google Cloud project with App Engine enabled

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Run the application locally:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:8080`

## Deploying to Google App Engine

1. Make sure you're logged in to Google Cloud:
```bash
gcloud auth login
```

2. Set your project:
```bash
gcloud config set project YOUR_PROJECT_ID
```

3. Deploy the application:
```bash
gcloud app deploy
```

4. View your deployed application:
```bash
gcloud app browse
```

## Project Structure

```
.
├── app.yaml          # App Engine configuration
├── server.js         # Main Express.js application
├── package.json      # Node.js dependencies and scripts
└── README.md         # This file
```

## Endpoints

- `GET /` - Homepage with interactive form
- `POST /` - Process form submission
- `GET /health` - Health check endpoint

## Notes

- The app uses Node.js 18 runtime
- Automatic scaling is configured (0-10 instances)
- Instance class is set to F1 (free tier eligible)

