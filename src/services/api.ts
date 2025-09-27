import axios from "axios";

const API_BASE_URL = "https://api.induxtechnology.com/api/auth";

export const loginUser = async (email: string, password: string) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/unified-login`, {
      email,
      password,
    });
    return response.data; // On success, return data
  } catch (error: any) {
    console.error("Login Error:", error.response?.data || error.message);
    // On failure, throw an error with a meaningful message
    const errorMessage = error.response?.data?.message || error.message || "An unknown error occurred during login.";
    throw new Error(errorMessage);
  }
};
