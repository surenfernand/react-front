import React, { useState } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
} from "@mui/material";
import axios from "axios";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true); 
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const API_BASE = "http://127.0.0.1:8000";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        // Login
        const res = await axios.post(`${API_BASE}/login`, { email, password }, { withCredentials: true });
        alert("Login successful!");
        console.log(res.data);
      } else {
        // Signup
        const res = await axios.post(`${API_BASE}/register`, { name, email, password, password_confirmation: password }, { withCredentials: true });
        alert("Registration successful!");
        console.log(res.data);
      }
    } catch (err) {
      console.error(err);
      alert("Error: " + err.response?.data?.message || err.message);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Paper sx={{ p: 4, boxShadow: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>
          {isLogin ? "Login" : "Sign Up"}
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {!isLogin && (
            <TextField
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" variant="contained" color="primary">
            {isLogin ? "Login" : "Sign Up"}
          </Button>
        </Box>

        <Typography align="center" sx={{ mt: 2, cursor: "pointer", color: "blue" }} onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
        </Typography>
      </Paper>
    </Container>
  );
};

export default AuthPage;
