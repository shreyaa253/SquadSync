#!/usr/bin/env python3
"""
Direct test of the OTP API without going through frontend
"""
import requests
import json

BASE_URL = "http://127.0.0.1:8000"

print("=" * 60)
print("Testing OTP API Directly")
print("=" * 60)

# Test with phone number
test_phones = [
    "8055727417",       # 10 digits (user's test)
    "918055727417",     # Already with country code
    "9876543210",       # Another 10-digit number
]

for phone in test_phones:
    print(f"\n--- Testing with phone: {phone} ---")
    
    try:
        response = requests.post(
            f"{BASE_URL}/api/request-otp/",
            json={"phone": phone},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        
        if response.status_code == 200:
            print("✓ SUCCESS")
        else:
            print("✗ FAILED")
            
    except requests.exceptions.ConnectionError:
        print("✗ Connection Error - Django server not running!")
        break
    except Exception as e:
        print(f"✗ Error: {str(e)}")
