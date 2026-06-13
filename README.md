# Movie Recommendation System

A portfolio-ready, production-grade web application for movie recommendations based on content similarity (TF-IDF and Cosine Similarity).

## Architecture

```mermaid
graph TD
    Client[Browser/React Client] -->|Search/Recommend| API[FastAPI Backend]
    API -->|Load on Startup| Data[(movies.csv)]
    API -->|Precompute| Model[TF-IDF & Cosine Similarity]
    Model --> API
    API -->|JSON Response| Client
```

## Features
- **Machine Learning**: Utilizes Scikit-learn for content-based filtering (Genres, Keywords, Cast, Director).
- **Dynamic Similarity**: Matrix calculations are performed dynamically in memory to optimize scalability.
- **Modern UI**: Built with React, featuring a glassmorphism aesthetic and dark mode by default.
- **Containerized**: Fully Dockerized for seamless deployment.

## Running with Docker (Recommended)
1. Ensure Docker and Docker Compose are installed.
2. Clone the repository.
3. Run the following command:
   ```bash
   docker-compose up --build
   ```
4. Access the frontend at `http://localhost:5173` and the backend API at `http://localhost:8000/docs`.

## Running Tests via Docker
To execute the tests without installing dependencies locally:
- **Backend**: `docker-compose run backend pytest`
- **Frontend**: `docker-compose run frontend npm run test`

## Running Locally (Without Docker)
1. Navigate to `backend/` and install requirements: `pip install -r requirements.txt`.
2. Run backend: `uvicorn main:app --reload`.
3. Navigate to `frontend/` and install dependencies: `npm install`.
4. Run frontend: `npm run dev`.

---
Created by [![GitHub Logo](https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png){: width="20" height="20" }] [Hakim](https://github.com/amhakimouse)
