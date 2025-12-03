import axios from 'axios';

async function testRegistration() {
  try {
    const response = await axios.post('http://localhost:3005/api/auth/register', {
      email: 'testuser@example.com',
      username: 'testuser',
      password: 'testpassword123'
    });
    
    console.log('Registration successful:', response.data);
  } catch (error) {
    if (error.response) {
      console.log('Registration failed with status:', error.response.status);
      console.log('Error data:', error.response.data);
    } else {
      console.log('Registration failed with error:', error.message);
    }
  }
}

testRegistration();