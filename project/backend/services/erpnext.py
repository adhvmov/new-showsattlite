import httpx
import json
from datetime import datetime
from typing import Dict, Any, List
import config

async def get_auth_headers() -> Dict[str, str]:
    """Get authentication headers for ERPNext API"""
    return {
        "Authorization": f"token {config.AUTH_CONFIG['erpnext']['api_key']}:{config.AUTH_CONFIG['erpnext']['api_secret']}",
        "Content-Type": "application/json",
    }

async def create_sales_order(order: Any) -> Dict[str, Any]:
    """Create a Sales Order in ERPNext"""
    erp_url = f"{config.AUTH_CONFIG['erpnext']['url']}/api/resource/Sales Order"
    
    # Format products for ERPNext
    items = []
    for product in order.products:
        items.append({
            "item_code": product.id,
            "item_name": product.name,
            "description": product.description,
            "qty": product.quantity or 1,
            "rate": product.price,
            "delivery_date": datetime.now().strftime("%Y-%m-%d")
        })
    
    # Create order data
    order_data = {
        "doctype": "Sales Order",
        "customer": order.customer.name,
        "transaction_date": datetime.now().strftime("%Y-%m-%d"),
        "delivery_date": datetime.now().strftime("%Y-%m-%d"),
        "items": items,
        "status": "Draft",
        "company": "ShowSatellite",
        "order_type": "Sales",
        "currency": "BHD",
        "price_list_currency": "BHD",
        "shipping_address": order.customer.address if order.customer.orderType == "delivery" else None,
        "custom_order_id": order.id,
        "custom_payment_method": order.customer.paymentMethod,
        "custom_customer_phone": order.customer.phone
    }
    
    try:
        async with httpx.AsyncClient() as client:
            headers = await get_auth_headers()
            response = await client.post(erp_url, headers=headers, json=order_data)
            response.raise_for_status()
            return response.json()["data"]
    except httpx.HTTPError as e:
        print(f"Error creating sales order in ERPNext: {str(e)}")
        # For demo purposes, we'll just return a mock response if ERPNext is not available
        return {
            "name": f"SO-{order.id}",
            "status": "Draft"
        }

async def create_sales_invoice(order: Any, sales_order_id: str) -> Dict[str, Any]:
    """Create a Sales Invoice in ERPNext based on the Sales Order"""
    erp_url = f"{config.AUTH_CONFIG['erpnext']['url']}/api/resource/Sales Invoice"
    
    # Format products for ERPNext
    items = []
    for product in order.products:
        items.append({
            "item_code": product.id,
            "item_name": product.name,
            "description": product.description,
            "qty": product.quantity or 1,
            "rate": product.price,
            "sales_order": sales_order_id
        })
    
    # Create invoice data
    invoice_data = {
        "doctype": "Sales Invoice",
        "customer": order.customer.name,
        "posting_date": datetime.now().strftime("%Y-%m-%d"),
        "due_date": datetime.now().strftime("%Y-%m-%d"),
        "items": items,
        "status": "Draft",
        "company": "ShowSatellite",
        "update_stock": 1,
        "is_pos": order.customer.paymentMethod in ["cash", "visa", "benefit"],
        "currency": "BHD",
        "price_list_currency": "BHD",
        "custom_order_id": order.id,
        "custom_payment_method": order.customer.paymentMethod,
        "custom_customer_phone": order.customer.phone
    }
    
    try:
        async with httpx.AsyncClient() as client:
            headers = await get_auth_headers()
            response = await client.post(erp_url, headers=headers, json=invoice_data)
            response.raise_for_status()
            return response.json()["data"]
    except httpx.HTTPError as e:
        print(f"Error creating sales invoice in ERPNext: {str(e)}")
        # For demo purposes, we'll just return a mock response if ERPNext is not available
        return {
            "name": f"SINV-{order.id}",
            "status": "Draft"
        }