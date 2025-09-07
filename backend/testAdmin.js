// testAdmin.js - Test admin endpoints
const axios = require('axios');

const testAdminEndpoints = async () => {
  try {
    console.log('Testing admin login...');
    
    // First, login as admin to get token
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@taleglobal.com',
      password: 'admin123'
    });
    
    if (!loginResponse.data.success) {
      console.error('Login failed:', loginResponse.data.message);
      return;
    }
    
    const token = loginResponse.data.token;
    console.log('Login successful, token received');
    
    // Test dashboard stats endpoint
    console.log('\nTesting dashboard stats endpoint...');
    const statsResponse = await axios.get('http://localhost:5000/api/admin/dashboard/stats', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('Dashboard stats response:', JSON.stringify(statsResponse.data, null, 2));
    
    // Test candidates endpoint
    console.log('\nTesting candidates endpoint...');
    const candidatesResponse = await axios.get('http://localhost:5000/api/admin/candidates', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('Candidates response:', JSON.stringify(candidatesResponse.data, null, 2));
    
  } catch (error) {
    console.error('Test failed:', error.response?.data || error.message);
  }
};

testAdminEndpoints();