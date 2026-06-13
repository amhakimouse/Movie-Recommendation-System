import pytest
from fastapi.testclient import TestClient
import os
import sys

# Add backend directory to sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

# Set env var for test client to find the data BEFORE importing app
os.environ["DATA_PATH"] = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../data/movies.csv'))

from main import app

def test_health_check():
    with TestClient(app) as client:
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json()["status"] == "ok"

def test_search_endpoint():
    with TestClient(app) as client:
        response = client.get("/api/movies/search?q=Avatar")
        assert response.status_code == 200
        assert "matches" in response.json()
        assert len(response.json()["matches"]) > 0

def test_recommend_endpoint():
    with TestClient(app) as client:
        response = client.get("/api/movies/recommend?title=Avatar&limit=2")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        if len(data) > 0:
            assert "title" in data[0]
            assert "similarity" in data[0]

def test_recommend_endpoint_not_found():
    with TestClient(app) as client:
        response = client.get("/api/movies/recommend?title=NonExistentMovie12345")
        assert response.status_code == 404
