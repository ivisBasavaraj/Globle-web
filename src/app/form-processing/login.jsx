import { formType } from "../../globals/constants";
import authService from "../../services/authService";

async function processLogin(formData, result) {
    if(isValid(formData.username) && isValid(formData.password)) {
        try {
            // Use email as username for backend authentication
            const loginResult = await authService.login(formData.username, formData.password);
            
            if (loginResult.success) {
                // Check if user role matches the login type
                const userRole = loginResult.user.role;
                let roleMatches = false;
                
                if (formData.type === formType.LOGIN_CANDIDATE && userRole === 'candidate') {
                    roleMatches = true;
                } else if (formData.type === formType.LOGIN_EMPLOYER && userRole === 'employer') {
                    roleMatches = true;
                } else if (formData.type === formType.LOGIN_ADMIN && userRole === 'admin') {
                    roleMatches = true;
                }
                
                if (roleMatches) {
                    result({ success: true, user: loginResult.user });
                } else {
                    result({ success: false, message: 'Invalid user role for this login type' });
                }
            } else {
                result({ success: false, message: loginResult.message });
            }
        } catch (error) {
            result({ success: false, message: 'Login failed. Please try again.' });
        }
    } else {
        result({ success: false, message: 'Username and password are required' });
    }
}

function isValid(value) {
    return value !== undefined 
    && value !== null 
    && value !== "";
}

export default processLogin;