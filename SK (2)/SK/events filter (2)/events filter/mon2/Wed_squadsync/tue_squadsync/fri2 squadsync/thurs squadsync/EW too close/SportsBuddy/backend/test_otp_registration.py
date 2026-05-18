#!/usr/bin/env python3
"""
Quick test script for OTP SMS registration API
Run this from your backend directory: python test_otp_registration.py
"""

import requests
import time
import json

BASE_URL = "http://127.0.0.1:8000/api"

# Test colors for output
GREEN = '\033[92m'
RED = '\033[91m'
YELLOW = '\033[93m'
RESET = '\033[0m'

def print_success(msg):
    print(f"{GREEN}✓ {msg}{RESET}")

def print_error(msg):
    print(f"{RED}✗ {msg}{RESET}")

def print_info(msg):
    print(f"{YELLOW}ℹ {msg}{RESET}")

def test_request_otp():
    """Test requesting OTP"""
    print("\n" + "="*50)
    print("TEST 1: Request OTP")
    print("="*50)
    
    phone = "9876543210"  # Test phone number
    print_info(f"Requesting OTP for phone: {phone}")
    
    try:
        response = requests.post(
            f"{BASE_URL}/request-otp/",
            json={"phone": phone},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        data = response.json()
        print(f"Response: {json.dumps(data, indent=2)}")
        
        if response.status_code == 200 and data.get("success"):
            print_success("OTP requested successfully")
            return phone, True
        else:
            print_error(f"Failed to request OTP: {data.get('message', 'Unknown error')}")
            return phone, False
            
    except Exception as e:
        print_error(f"Exception: {str(e)}")
        return phone, False

def test_verify_otp_invalid(phone):
    """Test verifying with invalid OTP"""
    print("\n" + "="*50)
    print("TEST 2: Verify OTP (Invalid OTP)")
    print("="*50)
    
    print_info("Attempting to verify with invalid OTP")
    
    try:
        response = requests.post(
            f"{BASE_URL}/verify-otp/",
            json={
                "phone": phone,
                "otp": "000000",  # Wrong OTP
                "username": "testuser123",
                "email": "test@example.com",
                "password": "Test@123456"
            },
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        data = response.json()
        print(f"Response: {json.dumps(data, indent=2)}")
        
        if response.status_code == 400:
            print_success("Invalid OTP rejected correctly")
        else:
            print_error("Unexpected response")
            
    except Exception as e:
        print_error(f"Exception: {str(e)}")

def test_verify_otp_expired(phone):
    """Test verifying with expired OTP"""
    print("\n" + "="*50)
    print("TEST 3: Verify OTP (Expired OTP - Wait 10+ minutes)")
    print("="*50)
    
    print_info("This test requires waiting > 10 minutes")
    print_info("Skipping for now (manual test recommended)")

def test_invalid_phone():
    """Test with invalid phone format"""
    print("\n" + "="*50)
    print("TEST 4: Request OTP (Invalid Phone)")
    print("="*50)
    
    invalid_phones = [
        {"phone": "123"},  # Too short
        {"phone": "abcdefghij"},  # Non-numeric
        {"phone": "91123456789012"},  # Too long
    ]
    
    for phone_obj in invalid_phones:
        phone = phone_obj["phone"]
        print_info(f"Testing invalid phone: {phone}")
        
        try:
            response = requests.post(
                f"{BASE_URL}/request-otp/",
                json=phone_obj,
                timeout=10
            )
            
            print(f"Status Code: {response.status_code}")
            
            if response.status_code == 400:
                print_success("Invalid phone rejected correctly")
            else:
                print_error("Invalid phone was accepted (should be rejected)")
                
        except Exception as e:
            print_error(f"Exception: {str(e)}")

def test_missing_fields():
    """Test request with missing fields"""
    print("\n" + "="*50)
    print("TEST 5: Missing Required Fields")
    print("="*50)
    
    test_cases = [
        {"test_name": "Empty phone", "data": {}},
        {"test_name": "Missing OTP", "data": {"phone": "9876543210", "username": "user", "email": "user@test.com", "password": "pass"}},
    ]
    
    for test_case in test_cases:
        print_info(f"Testing: {test_case['test_name']}")
        
        try:
            endpoint = "/request-otp/" if "phone" in test_case["data"] and "otp" not in test_case["data"] else "/verify-otp/"
            
            response = requests.post(
                f"{BASE_URL}{endpoint}",
                json=test_case["data"],
                timeout=10
            )
            
            print(f"Status Code: {response.status_code}")
            
            if response.status_code == 400:
                print_success("Missing field validation working")
            else:
                print_error("Missing field validation failed")
                
        except Exception as e:
            print_error(f"Exception: {str(e)}")

def main():
    print("\n" + "="*70)
    print("OTP SMS REGISTRATION API - TEST SUITE")
    print("="*70)
    
    print_info("Base URL: " + BASE_URL)
    print_info("Make sure Django server is running!")
    
    # Test 1: Request OTP
    phone, success = test_request_otp()
    
    if success:
        # Show OTP to user for manual testing
        print_info("In a real scenario, OTP will be sent via SMS")
        print_info("For manual testing, check the database or SMS received")
        
        # Wait for user to input OTP
        otp_input = input("\nEnter the OTP you received (or press Enter to skip): ").strip()
        
        if otp_input:
            print("\n" + "="*50)
            print("TEST: Verify OTP (Manual Input)")
            print("="*50)
            
            try:
                response = requests.post(
                    f"{BASE_URL}/verify-otp/",
                    json={
                        "phone": phone,
                        "otp": otp_input,
                        "username": f"testuser_{int(time.time())}",
                        "email": f"test_{int(time.time())}@example.com",
                        "password": "Test@123456"
                    },
                    timeout=10
                )
                
                print(f"Status Code: {response.status_code}")
                data = response.json()
                print(f"Response: {json.dumps(data, indent=2)}")
                
                if response.status_code == 200 and data.get("success"):
                    print_success("Registration successful!")
                else:
                    print_error(f"Registration failed: {data.get('message', 'Unknown error')}")
                    
            except Exception as e:
                print_error(f"Exception: {str(e)}")
    
    # Test 2: Invalid OTP
    test_verify_otp_invalid(phone)
    
    # Test 3: Invalid phone format
    test_invalid_phone()
    
    # Test 4: Missing fields
    test_missing_fields()
    
    print("\n" + "="*70)
    print("TEST SUITE COMPLETED")
    print("="*70)

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\nTests interrupted by user")
    except Exception as e:
        print_error(f"Unexpected error: {str(e)}")
