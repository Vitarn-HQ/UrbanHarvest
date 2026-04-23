from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import time
import random
import numpy as np

app = FastAPI(title="UrbanHarvest API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simulated vertical farming automation system
class FarmAutomation:
    def __init__(self):
        self.zones = []
        self.sensors = {}
        self.alerts = []
        self.initialize_system()
    
    def initialize_system(self):
        """Initialize vertical farming system"""
        self.zones = [
            {
                "id": 1,
                "name": "Zone A - Leafy Greens",
                "crop": "Lettuce",
                "stage": "Vegetative",
                "status": "active",
                "harvest_days": 14,
                "progress": 65
            },
            {
                "id": 2,
                "name": "Zone B - Herbs",
                "crop": "Basil",
                "stage": "Flowering",
                "status": "active",
                "harvest_days": 7,
                "progress": 85
            },
            {
                "id": 3,
                "name": "Zone C - Microgreens",
                "crop": "Radish Sprouts",
                "stage": "Germination",
                "status": "maintenance",
                "harvest_days": 5,
                "progress": 30
            },
            {
                "id": 4,
                "name": "Zone D - Tomatoes",
                "crop": "Cherry Tomatoes",
                "stage": "Fruiting",
                "status": "active",
                "harvest_days": 21,
                "progress": 75
            }
        ]
        
        self.sensors = {
            "humidity": 75,
            "temperature": 22,
            "light": 45000,
            "co2": 800,
            "ph": 6.5,
            "energy": 45.2
        }
        
        self.alerts = [
            {
                "id": 1,
                "title": "Low Humidity Alert",
                "description": "Zone A humidity below optimal range",
                "severity": "medium",
                "time": "10:30 AM"
            },
            {
                "id": 2,
                "title": "Nutrient Solution Low",
                "description": "Zone C nutrient reservoir at 20%",
                "severity": "high",
                "time": "09:15 AM"
            },
            {
                "id": 3,
                "title": "LED Panel Maintenance",
                "description": "Zone B LED panel efficiency degraded",
                "severity": "low",
                "time": "08:00 AM"
            }
        ]
    
    def adjust_environment(self, zone_id, parameter, value):
        """
        Adjust environmental parameters.
        In production, this would:
        - Control HVAC systems
        - Adjust LED lighting
        - Regulate irrigation
        - Monitor CO2 levels
        """
        zone = next((z for z in self.zones if z["id"] == zone_id), None)
        if not zone:
            return None
        
        # Simulate adjustment
        self.sensors[parameter] = value
        
        return {
            "zone_id": zone_id,
            "parameter": parameter,
            "new_value": value,
            "timestamp": time.time()
        }
    
    def calculate_growth_rate(self, zone_id):
        """
        Calculate growth rate based on conditions.
        In production, this would:
        - Analyze historical growth data
        - Consider environmental factors
        - Predict harvest time
        - Optimize growth conditions
        """
        base_rate = 0.05  # 5% daily growth
        temp_factor = 1.0 if 20 <= self.sensors['temperature'] <= 25 else 0.8
        light_factor = min(1.0, self.sensors['light'] / 50000)
        
        growth_rate = base_rate * temp_factor * light_factor
        return round(growth_rate * 100, 2)

farm = FarmAutomation()

class ControlRequest(BaseModel):
    zone_id: int
    parameter: str
    value: float

@app.get("/")
async def root():
    return {"message": "UrbanHarvest API - Vertical Farming Automation Dashboard"}

@app.get("/zones")
async def get_zones():
    """
    Get all growing zones.
    In production, this would:
    - Query zone database
    - Include crop status
    - Show environmental conditions
    - Provide harvest predictions
    """
    return farm.zones

@app.get("/sensors")
async def get_sensors():
    """
    Get current sensor readings.
    In production, this would:
    - Query IoT sensor network
    - Include historical data
    - Show calibration status
    - Provide anomaly detection
    """
    return farm.sensors

@app.get("/alerts")
async def get_alerts():
    """
    Get system alerts.
    In production, this would:
    - Query alert database
    - Include severity levels
    - Show resolution status
    - Provide automated responses
    """
    return farm.alerts

@app.post("/control")
async def control_system(request: ControlRequest):
    """
    Control farm automation systems.
    In production, this would:
    - Send commands to actuators
    - Validate safety constraints
    - Log all control actions
    - Provide feedback
    """
    result = farm.adjust_environment(request.zone_id, request.parameter, request.value)
    
    if not result:
        raise HTTPException(status_code=404, detail="Zone not found")
    
    return {
        "success": True,
        "control": result,
        "message": f"{request.parameter} adjusted to {request.value}"
    }

@app.get("/growth/{zone_id}")
async def get_growth_data(zone_id: int):
    """
    Get growth data for specific zone.
    In production, this would:
    - Calculate growth metrics
    - Predict harvest time
    - Provide optimization suggestions
    - Show historical trends
    """
    growth_rate = farm.calculate_growth_rate(zone_id)
    
    return {
        "zone_id": zone_id,
        "growth_rate": growth_rate,
        "estimated_harvest": random.randint(5, 30),
        "biomass": random.randint(40, 90),
        "health_score": random.randint(85, 98)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8015)
