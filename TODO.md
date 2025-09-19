# TODO: Fix POST /api/auth/login 400 Error

## Steps to Complete

- [x] Step 1: Fix User model to prevent double hashing in pre-save hook
- [x] Step 2: Add input validation in loginUser function for email and password
- [x] Step 3: Enhance error handling and logging in loginUser for better debugging
- [x] Step 4: Ensure passwordHash is correctly selected and compared in loginUser
- [x] Step 5: Test the login endpoint with valid and invalid credentials

## Test Instructions
Run the server: npm run dev
Test login with curl: curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"password"}'
