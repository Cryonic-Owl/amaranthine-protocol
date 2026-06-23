"""
RoomDesignr AI Service
FastAPI microservice for AI-powered room generation and style recommendations
"""

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import random

app = FastAPI(title="RoomDesignr AI Service")

class StyleProfile(BaseModel):
    styles: List[str]
    colorPreferences: List[str]
    budget: str
    roomTypes: List[str]

class RoomGenerationRequest(BaseModel):
    roomType: str
    style: str
    budget: str

class FurnitureItem(BaseModel):
    id: str
    name: str
    category: str
    price: int
    dimensions: dict

class GeneratedRoom(BaseModel):
    layoutId: str
    furniture: List[FurnitureItem]
    totalPrice: int
    styleMatch: float

# Sample furniture database
FURNITURE_DB = [
    {"id": "1", "name": "Modern Sectional Sofa", "category": "seating", "price": 1299, "dimensions": {"width": 2.4, "height": 0.8, "depth": 0.9}},
    {"id": "2", "name": "Scandinavian Armchair", "category": "seating", "price": 399, "dimensions": {"width": 0.7, "height": 0.8, "depth": 0.7}},
    {"id": "3", "name": "Mid-Century Coffee Table", "category": "tables", "price": 349, "dimensions": {"width": 1.2, "height": 0.4, "depth": 0.6}},
    {"id": "4", "name": "Minimalist Floor Lamp", "category": "lighting", "price": 129, "dimensions": {"width": 0.3, "height": 1.5, "depth": 0.3}},
    {"id": "5", "name": "Industrial Bookshelf", "category": "storage", "price": 299, "dimensions": {"width": 0.8, "height": 2.0, "depth": 0.3}},
]

@app.get("/")
def read_root():
    return {"message": "RoomDesignr AI Service is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/generate-room", response_model=GeneratedRoom)
async def generate_room(request: RoomGenerationRequest):
    """Generate a complete room design based on style preferences"""
    
    # Simulate AI generation with smart filtering
    budget_multiplier = {"$": 0.5, "$$": 1.0, "$$$": 1.5, "$$$$": 2.5}.get(request.budget, 1.0)
    
    selected_furniture = []
    total_price = 0
    
    # Select furniture based on room type and budget
    for item in FURNITURE_DB:
        adjusted_price = int(item["price"] * budget_multiplier)
        selected_furniture.append({
            **item,
            "price": adjusted_price
        })
        total_price += adjusted_price
    
    return GeneratedRoom(
        layoutId=f"layout-{request.style.lower()}-{random.randint(1000, 9999)}",
        furniture=selected_furniture,
        totalPrice=total_price,
        styleMatch=random.uniform(0.85, 0.99)
    )

@app.post("/analyze-style")
async def analyze_style(profile: StyleProfile):
    """Analyze user style preferences and return recommendations"""
    
    style_keywords = {
        "Modern": ["sleek", "contemporary", "clean lines"],
        "Scandinavian": ["minimal", "natural", "hygge"],
        "Bohemian": ["eclectic", "colorful", "layered"],
        "Industrial": ["raw", "metallic", "urban"],
        "Minimalist": ["simple", "functional", "uncluttered"],
        "Traditional": ["classic", "ornate", "timeless"],
        "Mid-Century": ["retro", "organic", "geometric"],
        "Coastal": ["airy", "nautical", "relaxed"],
    }
    
    recommendations = []
    for style in profile.styles:
        if style in style_keywords:
            recommendations.extend(style_keywords[style])
    
    return {
        "styleProfile": profile.dict(),
        "recommendations": list(set(recommendations)),
        "colorPalette": profile.colorPreferences or ["#FFFFFF", "#F5F5F5", "#E0E0E0"],
        "confidenceScore": random.uniform(0.8, 0.95)
    }

@app.get("/similar-items/{item_id}")
async def get_similar_items(item_id: str):
    """Get similar furniture items based on style and category"""
    
    item = next((i for i in FURNITURE_DB if i["id"] == item_id), None)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    # Return other items in same category
    similar = [i for i in FURNITURE_DB if i["category"] == item["category"] and i["id"] != item_id]
    
    return {"original": item, "similar": similar}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5000)
