# CI/CD Pipeline Documentation

This document outlines the Continuous Integration and Continuous Deployment (CI/CD) pipeline configured for this project using GitHub Actions.

## Overview

The pipeline automates the testing and deployment process to ensure code quality and streamline releases. It is defined in the workflow file located at `.github/workflows/ci-cd.yml`.

The pipeline consists of three main jobs:
1.  **`test_backend`**: Installs dependencies and runs tests for the Flask backend.
2.  **`test_frontend`**: Installs dependencies and runs tests for the React frontend.
3.  **`deploy`**: Deploys the application to a production server after both backend and frontend tests pass successfully. This job only runs on pushes to the `main` branch.

---

## Workflow Triggers

The pipeline is triggered on the following events:
-   **`push`**: Whenever code is pushed to the `main` branch.
-   **`pull_request`**: Whenever a pull request is opened or updated targeting the `main` branch.

---

## Jobs Breakdown

### 1. `test_backend`

This job validates the Flask API.

-   **Environment**: Runs on the latest Ubuntu runner.
-   **Working Directory**: `api/`
-   **Steps**:
    1.  **Checkout repository**: Checks out the source code.
    2.  **Set up Python**: Configures a Python 3.9 environment.
    3.  **Install Pipenv**: Installs `pipenv` for package management.
    4.  **Install backend dependencies**: Runs `pipenv install --dev` to install both production and development packages specified in the `api/Pipfile`.
    5.  **Run backend tests**: Executes `pipenv run pytest` to run the test suite.

### 2. `test_frontend`

This job validates the React application.

-   **Environment**: Runs on the latest Ubuntu runner.
-   **Steps**:
    1.  **Checkout repository**: Checks out the source code.
    2.  **Set up Node.js**: Configures a Node.js 20.x environment and enables caching for `npm` packages to speed up subsequent runs.
    3.  **Install frontend dependencies**: Runs `npm install` to install all packages listed in `package.json`.
    4.  **Run frontend tests**: Executes `npm test` to run the frontend test suite using Jest.

### 3. `deploy`

This job deploys the application. It is dependent on the success of `test_backend` and `test_frontend` and only runs on a direct push to the `main` branch.

-   **Environment**: Runs on the latest Ubuntu runner.
-   **Steps**:
    1.  **Checkout repository**: Checks out the latest code from the `main` branch.
    2.  **Deploy to server via SSH**:
        -   Uses the `appleboy/ssh-action` to securely connect to the production server.
        -   Pulls the latest changes from the `main` branch.
        -   Restarts the backend service (e.g., a Gunicorn process managed by systemd).
        -   Builds the frontend static assets (`npm run build`).
        -   Restarts the web server (e.g., Nginx) that serves the application.

---

## Setup and Configuration

To make this CI/CD pipeline fully operational, you need to configure the following:

### 1. Backend Prerequisites

-   Ensure your Flask application code resides in the `/api` directory.
-   A `Pipfile` must be present in the `/api` directory, defining dependencies like `flask` and `pytest`.
-   Your tests should be discoverable by `pytest` (e.g., located in `api/tests/`).

### 2. Frontend Prerequisites

-   A `package.json` file must be present in the root directory.
-   It must contain a `test` script, for example: `"test": "jest"`.
-   You need to set up a testing framework like Jest and Testing Library. This has been pre-configured with the provided `jest.config.js` and `package.json`.

### 3. Deployment Secrets

The deployment job requires secrets to be configured in your GitHub repository. These secrets are used to securely access your production server.

**To add secrets:**
1.  Go to your repository on GitHub.
2.  Click on **Settings** > **Secrets and variables** > **Actions**.
3.  Click **New repository secret** for each of the following:

    -   `SSH_HOST`: The IP address or hostname of your production server.
        -   Example: `123.45.67.89`
    -   `SSH_USERNAME`: The username to log in to the server.
        -   Example: `ubuntu`
    -   `SSH_PRIVATE_KEY`: The private SSH key corresponding to a public key that has been added to the server's `~/.ssh/authorized_keys` file for the user.
        -   **Important**: Copy the entire content of your private key file (e.g., `id_rsa`), including the `-----BEGIN...` and `-----END...` lines.

After configuring these files and secrets, the GitHub Actions pipeline will run automatically on your next push or pull request to the `main` branch.
