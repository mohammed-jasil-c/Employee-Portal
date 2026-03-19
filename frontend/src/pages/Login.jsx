import { useState } from "react";
import { useNavigate } from "react-router-dom";  
import API from "../API/api";

function Login({ setAuth }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();   

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      await API.post("login/", { email, password });
      setAuth(true);
      navigate("/employees");   
    } catch {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center p-4">
  <div className="w-full max-w-md bg-white rounded-lg shadow-2xl p-8">
    <div className="text-center mb-8">
      <h1 className="text-4xl font-bold text-red-800 mb-2">
        Employee Portal
      </h1>
      
      <p className="text-gray-600">Sign in to your account</p>
    </div>

        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input 
              type="email"
              placeholder="your@email.com" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input 
              type="password" 
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <button 
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition duration-200 mt-6"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </div>

        
      </div>
    </div>
  );
}

export default Login;