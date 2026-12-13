from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
import httpx
from pydantic import BaseModel
import uvicorn
from datetime import datetime
import json
import os
from models import Product, Customer, Order
from services.erpnext import create_sales_order, create_sales_invoice
import config

app = FastAPI(title="ShowSatellite API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Replace with your frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load mock data
with open("products.json") as f:
    products_data = json.load(f)

# Endpoints

@app.get("/api/products", response_model=List[Product])
async def get_products(
    brand: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    size: Optional[int] = None,
    resolution: Optional[str] = None,
    featured: Optional[bool] = None
):
    """Get all products with optional filtering"""
    filtered_products = products_data
    
    if brand:
        filtered_products = [p for p in filtered_products if p["brand"].lower() == brand.lower()]
    
    if min_price:
        filtered_products = [p for p in filtered_products if p["price"] >= min_price]
    
    if max_price:
        filtered_products = [p for p in filtered_products if p["price"] <= max_price]
    
    if size:
        filtered_products = [p for p in filtered_products if p["size"] == size]
    
    if resolution:
        filtered_products = [p for p in filtered_products if p["resolution"] == resolution]
    
    if featured is not None:
        filtered_products = [p for p in filtered_products if p["featured"] == featured]
    
    return filtered_products

@app.get("/api/products/{product_id}", response_model=Product)
async def get_product(product_id: str):
    """Get a specific product by ID"""
    for product in products_data:
        if product["id"] == product_id:
            return product
    
    raise HTTPException(status_code=404, detail="Product not found")

@app.get("/api/products/brand/{brand}", response_model=List[Product])
async def get_products_by_brand(brand: str):
    """Get all products of a specific brand"""
    brand_products = [p for p in products_data if p["brand"].lower() == brand.lower()]
    
    if not brand_products:
        raise HTTPException(status_code=404, detail=f"No products found for brand: {brand}")
    
    return brand_products

class OrderRequest(BaseModel):
    products: List[Product]
    customer: Customer
    total: float

class OrderResponse(BaseModel):
    success: bool
    order_id: str
    message: str

@app.post("/api/orders", response_model=OrderResponse)
async def create_order(order_data: OrderRequest):
    """Create a new order and integrate with ERPNext"""
    try:
        # Create a new order
        order_id = f"ORD{datetime.now().strftime('%Y%m%d%H%M%S')}"
        
        # Save order to database (simplified for this example)
        new_order = Order(
            id=order_id,
            customer=order_data.customer,
            products=order_data.products,
            total=order_data.total,
            status="pending",
            created_at=datetime.now().isoformat()
        )
        
        # Create sales order in ERPNext
        erp_sales_order = await create_sales_order(new_order)
        
        # Create sales invoice in ERPNext
        erp_sales_invoice = await create_sales_invoice(new_order, erp_sales_order["name"])
        
        return {
            "success": True,
            "order_id": order_id,
            "message": "Order created successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)