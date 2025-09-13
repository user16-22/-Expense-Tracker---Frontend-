// src/api/authApi.js
const API_KEY = process.env.REACT_APP_FIREBASE_API_KEY;

// 🔹 Signup
export const signup = async (email, password) => {
  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, returnSecureToken: true }),
      }
    );
    return await res.json();
  } catch (error) {
    return { error };
  }
};

// 🔹 Login
export const login = async (email, password) => {
  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, returnSecureToken: true }),
      }
    );
    return await res.json();
  } catch (error) {
    return { error };
  }
};

// 🔹 Example GET, PUT, DELETE (optional, for later)
export const getUser = async (idToken) => {
  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      }
    );
    return await res.json();
  } catch (error) {
    return { error };
  }
};
