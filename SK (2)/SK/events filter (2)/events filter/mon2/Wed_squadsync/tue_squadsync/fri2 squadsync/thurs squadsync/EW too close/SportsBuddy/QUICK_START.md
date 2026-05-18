# OTP SMS Integration - QUICK START GUIDE

## What Was Implemented

Your application now has **OTP SMS verification** for user registration using the **Fast2SMS API**.

### Key Features:
✅ Phone number verification via OTP  
✅ 6-digit OTP with 10-minute expiry  
✅ SMS sent automatically via Fast2SMS API  
✅ Two-step registration process  
✅ User account created only after OTP verification  

---

## How It Works

### User Registration Flow:

```
User Starts Registration
         ↓
    [Step 1] User enters phone number
         ↓
    Request OTP API (/api/request-otp/)
         ↓
    Generate & Send SMS via Fast2SMS
         ↓
    [Step 2] User receives SMS with OTP
         ↓
    User enters OTP + account details
         ↓
    Verify OTP API (/api/verify-otp/)
         ↓
    OTP Valid? → User Account Created
    OTP Invalid? → Show Error & Ask to Retry
```

---

## Quick Setup

### 1. Backend is Ready ✓

Your Django backend is configured with:
- ✓ PhoneOTP model created
- ✓ SMS service with Fast2SMS API
- ✓ Two new API endpoints
- ✓ Database migrations applied

### 2. Frontend is Updated ✓

React registration page updated with:
- ✓ Phone number input field
- ✓ OTP verification screen
- ✓ Two-step registration form

### 3. Ready to Test ✓

---

## Testing the Feature

### Option 1: Use the Test Script (Recommended)

```bash
cd path/to/backend
python test_otp_registration.py
```

This will:
- Test requesting OTP
- Test OTP verification with invalid OTP
- Test with invalid phone formats
- Test missing field validation

### Option 2: Test via cURL

**Request OTP:**
```bash
curl -X POST http://127.0.0.1:8000/api/request-otp/ \
  -H "Content-Type: application/json" \
  -d '{"phone": "9876543210"}'
```

**Verify OTP:**
```bash
curl -X POST http://127.0.0.1:8000/api/verify-otp/ \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9876543210",
    "otp": "123456",
    "username": "john_doe",
    "email": "john@example.com",
    "password": "Test@123456"
  }'
```

### Option 3: Test via Frontend

1. Start your Django server
2. Start your React frontend
3. Go to Registration page
4. Enter phone number → Click "REQUEST OTP"
5. Receive SMS with OTP
6. Enter OTP and other details → Click "VERIFY & CREATE ACCOUNT"
7. Done! Account created.

---

## API Endpoints Reference

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/request-otp/` | POST | Send OTP to phone number |
| `/api/verify-otp/` | POST | Verify OTP and create account |

### Request OTP
```
POST /api/request-otp/

JSON Body:
{
  "phone": "9876543210"  // 10 or 12 digits
}

Response:
{
  "success": true,
  "message": "OTP sent successfully to your phone",
  "phone": "919876543210"
}
```

### Verify OTP
```
POST /api/verify-otp/

JSON Body:
{
  "phone": "9876543210",
  "otp": "123456",
  "username": "john_doe",
  "email": "john@example.com",
  "password": "Test@123456"
}

Response:
{
  "success": true,
  "message": "Registration successful! Your phone number has been verified.",
  "username": "john_doe"
}
```

---

## Files Modified/Created

### Backend Files:

1. **models.py** - Added `PhoneOTP` model
2. **sms_service.py** - New SMS service with Fast2SMS integration
3. **serializers.py** - Added `PhoneOTPSerializer` & `OTPVerifySerializer`
4. **views.py** - Added `request_otp()` and `verify_otp()` endpoints
5. **urls.py** - Added routes for new endpoints
6. **Migration file** - `0004_phoneotp_profile_phone.py` (applied to DB)

### Frontend Files:

1. **Register.jsx** - Updated with two-step OTP registration

### Documentation:

1. **OTP_SMS_IMPLEMENTATION.md** - Detailed documentation
2. **test_otp_registration.py** - Test script
3. **QUICK_START.md** - This file

---

## Troubleshooting

### OTP Not Received?

1. ✓ Check phone number format (must be 10 digits)
2. ✓ Check internet connection
3. ✓ Check SMS spam folder
4. ✓ Verify Fast2SMS API key is correct
5. ✓ Check Fast2SMS account balance

### OTP Expired?

- OTP expires after 10 minutes
- Request a new OTP by going back to Step 1

### OTP Invalid?

- Re-check the OTP from SMS message
- Do not share OTP with anyone

---

## SMS API Configuration

**API Provider:** Fast2SMS  
**API Key:** `ZKRaoY4Bz6SivlfkI1sF2q8LWjQNtDM3pdc7HgGuJhTPbnym5ef2UzwoSVyYhaqvKIND4r86ibHkR1ZW`

The OTP service is configured and ready to send SMS messages.

---

## Next Steps (Optional Enhancements)

- [ ] Add rate limiting to prevent brute force attacks
- [ ] Encrypt OTP in database for added security
- [ ] Add SMS delivery status tracking
- [ ] Create custom SMS template in Fast2SMS
- [ ] Add phone number to user's profile after registration
- [ ] Add optional resend OTP button with cooldown
- [ ] Set up monitoring for failed SMS sends

---

## Important: Production Deployment

Before deploying to production:

1. Use HTTPS/SSL encryption
2. Add API rate limiting
3. Encrypt sensitive data
4. Set up logging and monitoring
5. Configure backup SMS provider
6. Test with real phone numbers
7. Update SMS template with company branding
8. Review security best practices

---

## Support

For issues or questions:

1. Check the detailed documentation: `OTP_SMS_IMPLEMENTATION.md`
2. Run the test script: `python test_otp_registration.py`
3. Review the browser console for frontend errors
4. Check Django server logs for backend errors

---

## Summary

Your OTP SMS verification system is **100% ready to use**! 🎉

- ✓ Backend API endpoints created and tested
- ✓ Database schema updated
- ✓ Frontend registration form updated
- ✓ SMS service integrated with Fast2SMS API

Start testing and deploy when ready!
