import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // navigate import
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const navigate = useNavigate(); // 2. Hook initialize 
  const [activeTab, setActiveTab] = useState("login");

  // Authentication States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isKeepLoggedIn, setIsKeepLoggedIn] = useState(false);

  // Registration States
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  // API Endpoint configuration
  const API_URL = "http://localhost:3000/api/users";

  const validateInputs = () => {
    const nameRegex = /^[A-Za-z]+$/;
    const emailRegex = /^[a-zA-Z0-9._]+@gmail\.com$/;

    if (!nameRegex.test(firstName) || !nameRegex.test(lastName)) {
      toast.error("Names should only contain letters (No symbols or numbers)");
      return false;
    }
    if (firstName.length > 20 || lastName.length > 20) {
      toast.error("Name is too long! Max 15 characters allowed.");
      return false;
    }
    if (!emailRegex.test(signupEmail)) {
      toast.error("Invalid Email format! Use only letters, numbers and @gmail.com");
      return false;
    }
    if (signupEmail.length > 35) {
      toast.error("Email is too long!");
      return false;
    }
    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.endsWith("@gmail.com")) {
      toast.error("Invalid Email: Use @gmail.com");
      return;
    }
    
    const strongPasswordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@#]+$/;
    if (password.length < 7 || !strongPasswordRegex.test(password)) {
      toast.error("Password is too weak!");
      return;
    }
    
    if (!isKeepLoggedIn) {
      toast.info("Please check 'Keep me logged in'");
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/login`, {
        email: email.trim(),
        password: password
      });
      
      // Token store
      localStorage.setItem("token", response.data.token);
      toast.success(`Login Successful! Welcome, ${response.data.user?.name || "User"}.`);

      // 3. LOGIN SUCCESS 
      setTimeout(() => {
        navigate("/Dashboard"); 
      }, 1000); 

    } catch (err) {
      const errMsg = err.response?.data?.message || "Authentication failed.";
      toast.error(errMsg);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!validateInputs()) return;

    if (signupPassword.length < 7 || signupPassword.length > 20) {
      toast.error("Password must be 7-20 characters long!");
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/register`, {
        name: `${firstName.trim()} ${lastName.trim()}`,
        email: signupEmail.trim(),
        password: signupPassword
      });
      
      toast.success("Account created successfully!");
      setEmail(signupEmail); 
      setActiveTab("login");
      
    } catch (err) {
      const errMsg = err.response?.data?.message || "Registration failed.";
      toast.error(errMsg);
    }
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen flex flex-col items-center justify-center p-4 md:p-8 transition-colors duration-300">

      <ToastContainer position="top-right" autoClose={3000} />

      <div className="mb-6 mt-4 flex items-center gap-3">
        <div className="relative flex items-center justify-center w-14 h-14 bg-white rounded-xl shadow-sm border border-[#f0f1f5] overflow-hidden">
          <img
            src="/Gemini_Generated_Image_jwh6zujwh6zujwh6.png"
            alt="Campus Marketplace Logo"
            className="w-full h-full object-cover scale-110"
          />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#111318] leading-none">
            Campus Marketplace
          </h1>
        </div>
      </div>

      <main className="w-full max-w-[500px]">
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-[#dbdfe6]">

          <div className="flex p-4 border-b border-[#f0f1f5]">
            <div className="flex h-12 w-full items-center justify-center rounded-xl bg-[#f0f1f5] p-1.5">
              <button
                type="button"
                onClick={() => setActiveTab("login")}
                className={`flex h-full flex-1 items-center justify-center rounded-lg text-sm font-semibold transition-all cursor-pointer
                ${activeTab === "login" ? "bg-white shadow-sm text-[#111318]" : "text-[#606e8a]"}`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("signup")}
                className={`flex h-full flex-1 items-center justify-center rounded-lg text-sm font-semibold transition-all cursor-pointer
                ${activeTab === "signup" ? "bg-white shadow-sm text-[#111318]" : "text-[#606e8a]"}`}
              >
                Create Account
              </button>
            </div>
          </div>

          <div className="p-8">
            {activeTab === "login" && (
              <div>
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-[#111318]">Welcome Back</h2>
                  <p className="text-gray-400 mt-2">Sign in to your student account</p>
                </div>

                <form className="space-y-5" onSubmit={handleLogin}>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 ml-1">University Email</label>
                    <div className="relative">
                      <img src="/email.png" alt="" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. name@gmail.com"
                        className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 ml-1">Password</label>
                    <div className="relative">
                      <img src="/password.png" alt="" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Min 7 characters"
                        className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-1">
                    <input
                      type="checkbox"
                      id="remember"
                      checked={isKeepLoggedIn}
                      onChange={(e) => setIsKeepLoggedIn(e.target.checked)}
                      className="w-4 h-4 cursor-pointer accent-primary"
                    />
                    <label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer select-none">
                      Keep me logged in
                    </label>
                  </div>

                  <button type="submit" className="w-full py-4 bg-blue-600 text-white font-bold rounded-lg cursor-pointer hover:bg-blue-700 transition-colors">
                    Log In
                  </button>
                </form>
              </div>
            )}

            {activeTab === "signup" && (
              <div>
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-[#111318]">Join the Community</h2>
                  <p className="text-gray-400 mt-2 text-sm">Verify your campus identity to start trading</p>
                </div>
                <form className="space-y-4" onSubmit={handleSignup}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-gray-700 ml-1">First Name</label>
                      <input
                        type="text"
                        value={firstName}
                        maxLength={15}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="First Name"
                        className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-100"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-gray-700 ml-1">Last Name</label>
                      <input
                        type="text"
                        value={lastName}
                        maxLength={15}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Last Name"
                        className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-100"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 ml-1">University Email</label>
                    <div className="relative">
                      <img src="/email.png" alt="" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50" />
                      <input
                        type="email"
                        value={signupEmail}
                        maxLength={35}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        placeholder="name@gmail.com"
                        className="w-full pl-10 pr-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-100"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700 ml-1">Create Password</label>
                    <div className="relative">
                      <img src="/password.png" alt="" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50" />
                      <input
                        type="password"
                        value={signupPassword}
                        maxLength={20}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        placeholder="Enter password"
                        className="w-full pl-10 pr-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-100"
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="w-full py-4 bg-emerald-600 text-white font-bold rounded-lg cursor-pointer hover:bg-emerald-700 transition-colors">
                    Create Account
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;