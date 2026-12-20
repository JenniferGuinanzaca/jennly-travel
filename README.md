# Jennly — Travel Planner API

Jennly is a REST API for managing travel destinations. Built with Express, TypeScript, and Supabase, it allows users to create, view, filter, update, and delete destinations. Users can keep track of destination details such as country, category, planned visit date, whether they have visited, and add personal notes.

## API Endpoints

| Method | Endpoint | Description | Request Body | Success Status |
|:---:|---|---|---|:---:|
| GET | `/destinations` | Retrieve all destinations | None | 200 OK |
| GET | `/destinations/:id` | Retrieve a destination by ID | None | 200 OK |
| POST | `/destinations` | Create a new destination | Destination JSON object | 201 Created |
| PUT | `/destinations/:id` | Update an existing destination | Destination JSON object | 200 OK |
| DELETE | `/destinations/:id` | Delete a destination by ID | None | 200 OK |

### Query Parameters

| Parameter | Endpoint | Description | Example |
|---|---|---|---|
| `country` | `GET /destinations` | Filters destinations by country | `/destinations?country=Japan` |

### Destination Request Body
```json
{
  "destination": "Osaka",
  "country": "Japan",
  "category": "City",
  "visit_date": "2027-04-20",
  "visited": false,
  "notes": "Try the street food!"
}
```
## Example Response - POST destination
```json
{
  "id": 1,
  "destination": "Osaka",
  "country": "Japan",
  "category": "City",
  "visit_date": "2027-04-20",
  "visited": false,
  "notes": "Try the street food!",
  "created_at": "2026-12-20T10:30:00.000Z"
}
```
The API returns the newly created destination, including its automatically generated ID and creation timestamp.

## Live URL
- Production Base URL: https://jennly-travel.vercel.app/

## Running Locally
Before running Jennly, make sure you have installed:

Node.js
A Supabase account and project

### Step 1: Clone the repository
clone this repository!!

### Step 2: Install dependencies
Install the required project packages:
`npm install`

### Step 3: Configure environment variables
Create a .env file in the root directory of the project.
Add your Supabase project credentials:

`SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
PORT=3000`

Replace the example values with your own Supabase project URL and secret key.

### Step 4: Start the server
Run:
`npm run dev`

The API will be available at:
`http://localhost:3000`
You can test the API endpoints using Postman.