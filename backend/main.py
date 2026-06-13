from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from recommender import MovieRecommender
from pydantic import BaseModel
from typing import List
import os

app = FastAPI(title="Movie Recommendation API")

# Allow CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

recommender = None

class RecommendationResponse(BaseModel):
    title: str
    genres: str
    director: str
    cast: str
    overview: str
    similarity: float

@app.on_event("startup")
async def startup_event():
    global recommender
    # Look for data path from env var, defaulting to /app/data/movies.csv (Docker) or ../data/movies.csv (local)
    data_path = os.getenv("DATA_PATH", "../data/movies.csv")
    try:
        recommender = MovieRecommender(data_path=data_path)
        print(f"Loaded ML model successfully from {data_path}")
    except Exception as e:
        print(f"Warning: Could not load data on startup: {e}")
        recommender = None

@app.get("/api/movies/search")
async def search_movies(q: str, limit: int = 5):
    if not recommender:
        raise HTTPException(status_code=503, detail="Recommender model not loaded")
    matches = recommender.search_movies(q, limit)
    return {"matches": matches}

@app.get("/api/movies/recommend", response_model=List[RecommendationResponse])
async def recommend_movies(title: str, limit: int = 10):
    if not recommender:
        raise HTTPException(status_code=503, detail="Recommender model not loaded")
    recommendations = recommender.get_recommendations(title, limit)
    if not recommendations:
        raise HTTPException(status_code=404, detail="Movie not found or no recommendations available")
    return recommendations

@app.get("/health")
async def health_check():
    return {"status": "ok", "model_loaded": recommender is not None}
