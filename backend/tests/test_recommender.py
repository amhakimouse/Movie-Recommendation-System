import pytest
import os
import sys

# Add backend directory to sys.path so we can import modules
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from recommender import MovieRecommender

# Locate the mock csv from the tests folder
DATA_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../data/movies.csv'))

def test_recommender_initialization():
    recommender = MovieRecommender(data_path=DATA_PATH)
    assert recommender.df is not None
    assert len(recommender.movies) > 0
    assert recommender.feature_vectors is not None

def test_search_movies():
    recommender = MovieRecommender(data_path=DATA_PATH)
    matches = recommender.search_movies("Avatar")
    assert len(matches) > 0
    assert "Avatar" in matches

def test_get_recommendations():
    recommender = MovieRecommender(data_path=DATA_PATH)
    recommendations = recommender.get_recommendations("Avatar", limit=3)
    assert len(recommendations) > 0
    assert len(recommendations) <= 3
    # Check recommendation structure
    rec = recommendations[0]
    assert "title" in rec
    assert "similarity" in rec
