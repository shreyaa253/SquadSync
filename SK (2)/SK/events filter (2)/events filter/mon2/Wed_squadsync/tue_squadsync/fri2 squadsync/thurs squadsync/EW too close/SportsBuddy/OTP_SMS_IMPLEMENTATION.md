# OTP SMS Verification Implementation - Testing & Usage Guide

## Overview
This implementation adds OTP (One-Time Password) SMS verification to your registration process using the Fast2SMS API.

## Implementation Summary

### Backend Components

1. **PhoneOTP Model** (`users/models.py`)
   - Stores phone numbers, OTPs, and expiry timestamps
   - Auto-expires after 10 minutes
   - Tracks verification status

2. **SMS Service** (`users/sms_service.py`)
   - Generates 6-digit OTPs
   - Sends OTPs via Fast2SMS API
   - API Key: `ZKRaoY4Bz6SivlfkI1sF2q8LWjQNtDM3pdc7HgGuJhTPbnym5ef2UzwoSVyYhaqvKIND4r86ibHkR1ZW`

3. **API Endpoints** (`users/views.py`)
   - `POST /api/request-otp/` - Request OTP for phone verification
   - `POST /api/verify-otp/` - Verify OTP and create user account

4. **Serializers** (`users/serializers.py`)
   - `PhoneOTPSerializer` - Validates phone number format
   - `OTPVerifySerializer` - Validates OTP and registration details

### Frontend Components

- **Updated Register.jsx** - Two-step registration process
  - Step 1: Enter phone number and request OTP
  - Step 2: Enter OTP and complete registration details

## API Endpoints

### 1. Request OTP

**Endpoint:** `POST /api/request-otp/`

**Request Body:**
```json
{
  "phone": "10-digit or 12-digit with country code"
}
```

**Phone Number Formats Accepted:**
- 10 digits: `9876543210`
- 12 digits with country code: `919876543210`
- With country code prefix: `+919876543210`

**Response (Success):**
```json
{
  "success": true,
  "message": "OTP sent successfully to your phone",
  "phone": "919876543210"
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Failed to send OTP: [error details]"
}
```

### 2. Verify OTP & Register

**Endpoint:** `POST /api/verify-otp/`

**Request Body:**
```json
{
  "phone": "919876543210",
  "otp": "123456",
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Registration successful! Your phone number has been verified.",
  "username": "john_doe"
}
```

**Response (Error - Invalid OTP):**
```json
{
  "success": false,
  "message": "Invalid OTP. Please try again."
}
```

**Response (Error - Expired OTP):**
```json
{
  "success": false,
  "message": "OTP has expired. Please request a new one."
}
```

## Testing the Integration

### Test Case 1: Request OTP
```bash
curl -X POST http://127.0.0.1:8000/api/request-otp/ \
  -H "Content-Type: application/json" \
  -d '{"phone": "9876543210"}'
```

Expected Response:
- Status: 200 OK
- Message: "OTP sent successfully to your phone"
- SMS with OTP should be received on the phone number

### Test Case 2: Verify OTP with Correct Code
```bash
curl -X POST http://127.0.0.1:8000/api/verify-otp/ \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9876543210",
    "otp": "123456",
    "username": "testuser",
    "email": "test@example.com",
    "password": "Test@123456"
  }'
```

Expected Response:
- Status: 200 OK
- Message: "Registration successful! Your phone number has been verified."

### Test Case 3: Verify OTP with Incorrect Code
```bash
curl -X POST http://127.0.0.1:8000/api/verify-otp/ \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9876543210",
    "otp": "000000",
    "username": "testuser",
    "email": "test@example.com",
    "password": "Test@123456"
  }'
```

Expected Response:
- Status: 400 Bad Request
- Message: "Invalid OTP. Please try again."

### Test Case 4: Expired OTP (Wait > 10 minutes)
```bash
# Wait more than 10 minutes after requesting OTP, then:
curl -X POST http://127.0.0.1:8000/api/verify-otp/ \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "9876543210",
    "otp": "123456",
    "username": "testuser",
    "email": "test@example.com",
    "password": "Test@123456"
  }'
```

Expected Response:
- Status: 400 Bad Request
- Message: "OTP has expired. Please request a new one."

## SMS API Configuration

### Fast2SMS API Details

- **Base URL:** `https://www.fast2sms.com/dev/bulkV2`
- **API Key:** `ZKRaoY4Bz6SivlfkI1sF2q8LWjQNtDM3pdc7HgGuJhTPbnym5ef2UzwoSVyYhaqvKIND4r86ibHkR1ZW`
- **Rate Limit:** Depends on your Fast2SMS plan
- **Message Format:** OTP + expiry message

### Message Template
The default message sent is:
```
Your SquadSync verification code is [OTP]. This code will expire in 10 minutes. Do not share this code with anyone.
```

### Optional: Create Template in Fast2SMS

1. Log in to Fast2SMS dashboard
2. Go to "Templates" section
3. Create a new template with variable for OTP
4. Update `TemplateID` in `sms_service.py`

## Frontend Flow

### User Registration Process:

1. **Phone Entry Screen**
   - User enters 10-digit phone number
   - Click "REQUEST OTP"
   - OTP sent to phone via SMS

2. **OTP & Details Screen**
   - User enters 6-digit OTP received
   - User fills in username
   - User fills in email
   - User sets password
   - Click "VERIFY & CREATE ACCOUNT"

3. **Account Created**
   - User redirected to profile creation
   - Phone number stored in Profile model

## Database Schema

### PhoneOTP Table
```
- id (AutoField)
- phone (CharField, max_length=15, unique=True)
- otp (CharField, max_length=6)
- created_at (DateTimeField, auto_now_add=True)
- expires_at (DateTimeField)
- is_verified (BooleanField, default=False)
```

### Profile Table (Updated)
```
- phone (CharField, max_length=15, unique=True, null=True, blank=True)
```

## Error Handling

### Common Issues & Solutions

1. **"No OTP request found for this phone"**
   - Cause: User tried to verify without requesting OTP first
   - Solution: Request OTP first via `/api/request-otp/`

2. **"OTP has expired"**
   - Cause: More than 10 minutes passed since OTP request
   - Solution: Request a new OTP

3. **"Invalid OTP"**
   - Cause: Wrong OTP entered
   - Solution: Check SMS and enter correct OTP

4. **"Failed to send OTP"**
   - Cause: SMS API issue or network problem
   - Solution: Check internet connection and try again

5. **"Username already exists"**
   - Cause: Username already registered
   - Solution: Use a different username

6. **"Email already registered"**
   - Cause: Email already in use
   - Solution: Use a different email or login with that account

## Security Considerations

1. **OTP Expiry:** OTP automatically expires after 10 minutes
2. **Phone Uniqueness:** Phone number is unique in the database
3. **OTP Storage:** OTP stored in database (should add encryption for production)
4. **HTTPS:** Use HTTPS in production to protect OTP transmission
5. **Rate Limiting:** Consider adding rate limiting to prevent brute force attacks

## Production Deployment Checklist

- [ ] Add rate limiting to OTP request endpoint
- [ ] Encrypt OTP in database
- [ ] Add logging for security events
- [ ] Configure HTTPS/SSL
- [ ] Set up proper error handling and monitoring
- [ ] Add SMS delivery status tracking
- [ ] Configure backup SMS provider for redundancy
- [ ] Update Fast2SMS template with custom branding
- [ ] Test with actual phone numbers
- [ ] Set up monitoring for failed OTP sends

## Troubleshooting

### OTP Not Received

1. Check phone number format (must be valid)
2. Verify internet connection
3. Check SMS API balance in Fast2SMS account
4. Check spam folder for SMS
5. Try requesting OTP again

### Database Migration Issues

If migrations fail:
```bash
python manage.py migrate users --fake
python manage.py makemigrations users
python manage.py migrate users
```

### Dependencies

Make sure these packages are installed:
```bash
pip install django
pip install djangorestframework
pip install requests
```

## Next Steps

1. Test the registration flow end-to-end
2. Configure SMS template in Fast2SMS (optional)
3. Add rate limiting for production
4. Set up monitoring and logging
5. Deploy to production with HTTPS
