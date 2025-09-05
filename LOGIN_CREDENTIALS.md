# TaleGlobal Login Credentials

## Fixed Issues
- ✅ Fixed "An invalid form control is not focusable" error by adding `noValidate` to all forms
- ✅ Added client-side validation to replace HTML5 validation
- ✅ Created admin user and test users in database
- ✅ Added Admin login tab to signin popup

## Login Credentials

### Admin Login
- **Email:** admin@taleglobal.com
- **Password:** admin123
- **Role:** admin
- **Access:** Admin dashboard and all admin features

### Test Candidate Login
- **Email:** candidate@taleglobal.com
- **Password:** candidate123
- **Role:** candidate
- **Access:** Candidate dashboard and features

### Test Employer Login
- **Email:** employer@taleglobal.com
- **Password:** employer123
- **Role:** employer
- **Access:** Employer dashboard and features

## How to Login as Admin

1. Start the backend server:
   ```bash
   cd backend
   node server.js
   ```

2. Start the frontend:
   ```bash
   npm start
   ```

3. Click on the Login/Signin button
4. Select the "Admin" tab in the login popup
5. Enter the admin credentials:
   - Email: admin@taleglobal.com
   - Password: admin123
6. Click "Log in"

## Notes
- All forms now use `noValidate` to prevent HTML5 validation conflicts
- Client-side validation is implemented for better user experience
- Admin users will be redirected to `/admin/dashboard` after login
- The signin popup now has three tabs: Candidate, Employer, and Admin