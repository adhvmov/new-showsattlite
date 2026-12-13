from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class Product(BaseModel):
    id: str
    name: str
    brand: str
    description: str
    fullDescription: Optional[str] = None
    price: float
    discount: float
    image: str
    size: int
    resolution: str
    smartTv: bool
    connectivity: List[str]
    releaseDate: str
    model: Optional[str] = None
    rating: float
    reviews: int
    inStock: bool
    featured: bool
    quantity: Optional[int] = 1

class Customer(BaseModel):
    name: str
    phone: str
    address: Optional[str] = None
    location: Optional[str] = None
    notes: Optional[str] = None
    orderType: str  # 'delivery' or 'pickup'
    paymentMethod: str  # 'cash', 'visa', or 'benefit'

class Order(BaseModel):
    id: str
    customer: Customer
    products: List[Product]
    total: float
    status: str  # 'pending', 'processing', 'shipped', 'delivered', 'cancelled'
    created_at: str
    updated_at: Optional[str] = None