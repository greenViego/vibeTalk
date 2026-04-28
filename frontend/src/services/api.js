import axios from 'axios';

// 1. Set the base URL for your local backend
// When you deploy to Render or Vercel, you'll change this to your live URL
const API_URL = 'http://localhost:5000/api/vibe';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Function to analyze the message vibe
export const analyzeMessageVibe = async (message, perspective) => {
  try {
    const response = await api.post('/analyze', { message, perspective });
    return response.data;
  } catch (error) {
    console.error("Error analyzing vibe:", error);
    throw error;
  }
};

// 3. Function to get an improved version of the message
export const improveMessage = async (message) => {
  try {
    const response = await api.post('/improve', { message });
    return response.data;
  } catch (error) {
    console.error("Error improving message:", error);
    throw error;
  }
};

export default api;