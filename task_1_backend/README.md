# Task 1: Backend CRUD APIs for Comments

This directory contains the Flask backend application with CRUD (Create, Read, Update, Delete) APIs for managing comments on tasks.

## Project Structure

-   `api/`: Contains the main Flask application and its tests.
    -   `api.py`: The main Flask application file with all API endpoints.
    -   `tests/`: Contains the automated tests for the API.
        -   `test_comments_api.py`: The test suite for the comment-related endpoints.
-   `Pipfile`: Defines the Python dependencies for the project, managed by `pipenv`.
-   `README.md`: This documentation file.

---

## API Documentation

The following endpoints are available for managing comments.

### 1. Add a Comment to a Task

-   **Endpoint**: `POST /api/tasks/<task_id>/comments`
-   **Description**: Adds a new comment to the specified task.
-   **URL Params**:
    -   `task_id` (string, required): The ID of the task to add a comment to.
-   **Request Body**:
    ```json
    {
      "text": "This is a new comment."
    }
    ```
-   **Success Response (201 Created)**:
    ```json
    {
      "id": "c3",
      "text": "This is a new comment."
    }
    ```
-   **Error Responses**:
    -   `400 Bad Request`: If the `text` field is missing or empty in the request body.
    -   `404 Not Found`: If the specified `task_id` does not exist.

### 2. Update a Comment

-   **Endpoint**: `PUT /api/tasks/<task_id>/comments/<comment_id>`
-   **Description**: Updates the text of an existing comment.
-   **URL Params**:
    -   `task_id` (string, required): The ID of the task containing the comment.
    -   `comment_id` (string, required): The ID of the comment to update.
-   **Request Body**:
    ```json
    {
      "text": "This is the updated comment text."
    }
    ```
-   **Success Response (200 OK)**:
    ```json
    {
      "id": "c1",
      "text": "This is the updated comment text."
    }
    ```
-   **Error Responses**:
    -   `400 Bad Request`: If the `text` field is missing or empty.
    -   `404 Not Found`: If the `task_id` or `comment_id` does not exist.

### 3. Delete a Comment

-   **Endpoint**: `DELETE /api/tasks/<task_id>/comments/<comment_id>`
-   **Description**: Deletes a specific comment from a task.
-   **URL Params**:
    -   `task_id` (string, required): The ID of the task containing the comment.
    -   `comment_id` (string, required): The ID of the comment to delete.
-   **Success Response (204 No Content)**: The response body will be empty.
-   **Error Responses**:
    -   `404 Not Found`: If the `task_id` or `comment_id` does not exist.

---

## Local Setup and Development

### Prerequisites

-   Python 3.8+
-   `pipenv`

### Installation

1.  **Navigate to the backend directory**:
    ```sh
    cd task_1_backend
    ```

2.  **Install dependencies using Pipenv**:
    This command creates a virtual environment and installs the packages listed in the `Pipfile`.
    ```sh
    pipenv install --dev
    ```

### Running the Server

1.  **Activate the virtual environment**:
    ```sh
    pipenv shell
    ```

2.  **Run the Flask application**:
    ```sh
    flask --app api.api run --debug
    ```
    The server will start, and the API will be available at `http://127.0.0.1:5000`.

---

## Running Tests

To ensure the API is working correctly, you can run the automated tests using `pytest`.

1.  **Make sure you are in the `task_1_backend` directory and have the virtual environment activated.**

2.  **Run the tests**:
    ```sh
    pytest
    ```
    The tests will execute and display the results in the terminal.
