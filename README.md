# NestJS Tasks API

A simple RESTful API built with [NestJS](https://nestjs.com/) for managing tasks. This project serves as a backend service providing an in-memory task management system.

## Features

- Retrieve all tasks
- Retrieve a specific task by ID
- Search tasks by title

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or newer recommended)
- npm (comes with Node.js)

## Installation

```bash
npm install
```

## Running the app

```bash
# development
npm run start

# watch mode
npm run start:dev

# production mode
npm run start:prod
```

## API Endpoints

### Tasks

**Base path:** `/task`

#### 1. Get All Tasks
- **URL:** `/task`
- **Method:** `GET`
- **Query Parameters:**
  - `title` (optional): Filter tasks by title. (e.g., `/task?title=Setup`)
- **Success Response:**
  - **Code:** 200 OK
  - **Content:** Array of Task objects.

#### 2. Get Task by ID
- **URL:** `/task/:id`
- **Method:** `GET`
- **URL Parameters:**
  - `id` (required): The ID of the task.
- **Success Response:**
  - **Code:** 200 OK
  - **Content:** Single Task object.

### Task Object Structure Example

```json
{
  "id": 1,
  "title": "Setup Next.js & Tailwind",
  "status": "Done",
  "priority": "High",
  "userId": 1
}
```

## Running Tests

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```
