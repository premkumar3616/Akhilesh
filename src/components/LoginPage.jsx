import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { useGoogleLogin } from '@react-oauth/google';

const LoginPage = () => {
  // Shared state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Auth state
  const [isLoginView, setIsLoginView] = useState(true);
  const [name, setName] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500); // 2.5s loading simulation
    return () => clearTimeout(timer);
  }, []);

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      console.log("Successfully logged in with Google. Sending to backend...", tokenResponse);
      
      try {
        const response = await fetch('http://localhost:5000/api/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: tokenResponse.access_token })
        });

        const data = await response.json();
        
        if (response.ok) {
          alert(`Welcome, ${data.user.name || data.user.email}!`);
        } else {
          alert("Failed to authenticate with server.");
        }
      } catch (error) {
        console.error("Error communicating with backend:", error);
      }
    },
    onError: error => console.error("Google Login Failed:", error)
  });

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (response.ok) {
        alert(`Welcome back, ${data.user.name || data.user.email}!`);
      } else {
        alert(data.error || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("An error occurred during login.");
    }
  };

  const handleEmailSignup = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      alert("Please enter name, email, and password.");
      return;
    }
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();
      if (response.ok) {
        alert("Account created successfully! You can now log in.");
        setIsLoginView(true);
      } else {
        alert(data.error || "Registration failed");
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("An error occurred during registration.");
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter your email address in the email field first.");
      return;
    }
    alert(`Password reset link sent to ${email}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden bg-gray-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-gray-900 to-black z-0"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/20 blur-[100px] rounded-full pointer-events-none"></div>
        
        <style>
          {`
            @keyframes flyInRoof {
              0% { transform: translate(-40px, -20px) rotate(-15deg) scale(0.8); opacity: 0; }
              40% { transform: translate(5px, -5px) rotate(5deg) scale(1.6); opacity: 1; }
              60% { transform: translate(-2px, -3px) rotate(-2deg) scale(1.45); }
              80%, 100% { transform: translate(0, -2px) scale(1.5); opacity: 1; }
            }
            @keyframes slideUpBase {
              0% { transform: translateY(20px); opacity: 0; }
              40%, 100% { transform: translateY(0); opacity: 1; }
            }
            @keyframes popInDoor {
              0%, 30% { transform: scaleY(0); opacity: 0; transform-origin: bottom; }
              60% { transform: scaleY(1.1); opacity: 1; transform-origin: bottom; }
              80%, 100% { transform: scaleY(1); opacity: 1; transform-origin: bottom; }
            }
            .animate-roof {
              animation: flyInRoof 2s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
              transform-origin: 12px 9px;
            }
            .animate-base {
              animation: slideUpBase 2s ease-out infinite;
            }
            .animate-door {
              animation: popInDoor 2s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
            }
          `}
        </style>
        
        <div className="relative z-10 flex flex-col items-center justify-center">
          <div className="w-24 h-24 bg-white/5 backdrop-blur-xl rounded-3xl flex items-center justify-center border border-white/10 shadow-[0_0_40px_rgba(59,130,246,0.3)] mb-6">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="48" height="48" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="url(#house-gradient)" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="overflow-visible drop-shadow-[0_0_8px_rgba(96,165,250,0.6)]"
            >
              <defs>
                <linearGradient id="house-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#A855F7" />
                </linearGradient>
              </defs>
              <path d="M21 9v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9" className="animate-base" />
              <polyline points="9 22 9 12 15 12 15 22" className="animate-door" />
              <path d="M3 9l9-7 9 7" className="animate-roof" />
            </svg>
          </div>
          <div className="flex gap-1">
            {['L','O','A','D','I','N','G'].map((letter, i) => (
              <span 
                key={i} 
                className="text-white/80 font-light tracking-widest text-sm"
                style={{ animation: `pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite ${i * 0.15}s` }}
              >
                {letter}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>
        {`
          @keyframes dropRoofLogo {
            0% { transform: translateY(-15px) scale(0.9); opacity: 0; }
            50% { transform: translateY(2px) scale(1.05); opacity: 1; }
            100% { transform: translateY(0) scale(1); opacity: 1; }
          }
          .animate-roof-logo {
            animation: dropRoofLogo 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
            transform-origin: center;
          }
          
          @keyframes slideUpFade {
            0% { transform: translateY(20px); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
          }
          .animate-fade-1 { animation: slideUpFade 0.6s ease-out forwards; opacity: 0; animation-delay: 0.1s; }
          .animate-fade-2 { animation: slideUpFade 0.6s ease-out forwards; opacity: 0; animation-delay: 0.2s; }
          .animate-fade-3 { animation: slideUpFade 0.6s ease-out forwards; opacity: 0; animation-delay: 0.3s; }
          .animate-fade-4 { animation: slideUpFade 0.6s ease-out forwards; opacity: 0; animation-delay: 0.4s; }
        `}
      </style>
      <div className="min-h-screen relative flex items-center justify-center p-4">
        {/* Full Screen Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/premium_rental_home.png" 
            alt="Luxury Villa Background" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop"; 
            }}
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        {/* Glassmorphic Sliding Container */}
        <div className="relative z-10 w-full max-w-4xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden min-h-[500px]">
          
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/30 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/30 rounded-full blur-3xl pointer-events-none"></div>

          {/* The sliding track containing both panels */}
          <div 
            className="w-[200%] h-full flex transition-transform duration-700 ease-in-out relative z-20"
            style={{ transform: isLoginView ? 'translateX(0)' : 'translateX(-50%)' }}
          >
            
            {/* ======================= */}
            {/*       SIGN IN PANE      */}
            {/* ======================= */}
            {/* Words on LEFT, Form on RIGHT */}
            <div className="w-1/2 p-8 sm:p-12 h-full flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
              
              {/* Left Side: Branding */}
              <div className="md:w-5/12 flex flex-col items-center md:items-start text-center md:text-left">
                <div className="animate-fade-1 w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/30 shadow-lg mb-6">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="32" height="32" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="overflow-visible"
                  >
                    <path d="M3 10L12 3l9 7" className="animate-roof-logo" />
                    <path d="M5 10v11h14V10" />
                    <path d="M9 21v-6h6v6" />
                    <path d="M15 5v-2h-3v5" />
                  </svg>
                </div>
                <h1 className="animate-fade-2 text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4 leading-tight">Welcome</h1>
                <p className="animate-fade-3 text-white/70 font-light text-lg">Sign in to your premium account to access exclusive properties.</p>
              </div>

              {/* Right Side: Form */}
              <div className="md:w-7/12 w-full flex flex-col justify-center">
                <button 
                  type="button"
                  onClick={() => login()}
                  className="animate-fade-1 w-full flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl px-4 py-3.5 text-white font-medium transition-all duration-300 backdrop-blur-sm mb-6 group shadow-lg"
                >
                  <div className="bg-white p-1 rounded-full group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                  </div>
                  Sign in with Google
                </button>

                <div className="animate-fade-2 flex items-center mb-6">
                  <div className="flex-grow border-t border-white/20"></div>
                  <span className="px-4 text-sm text-white/50 bg-transparent">or email</span>
                  <div className="flex-grow border-t border-white/20"></div>
                </div>

                <form className="animate-fade-3 space-y-4" onSubmit={handleEmailLogin}>
                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-1.5 ml-1" htmlFor="email-login">Email</label>
                    <input 
                      id="email-login" 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email" 
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:bg-white/10 transition-all duration-300"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-1.5 ml-1" htmlFor="password-login">Password</label>
                    <div className="relative">
                      <input 
                        id="password-login" 
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••" 
                        className="w-full px-4 py-2.5 pr-10 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:bg-white/10 transition-all duration-300"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <div className="relative flex items-center justify-center">
                        <input type="checkbox" className="peer sr-only" />
                        <div className="w-4 h-4 rounded border border-white/30 bg-white/5 peer-checked:bg-blue-500 peer-checked:border-blue-500 transition-colors"></div>
                        <svg className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" viewBox="0 0 14 14" fill="none">
                          <path d="M3 8L6 11L11 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span className="text-sm text-white/70 group-hover:text-white transition-colors">Remember me</span>
                    </label>
                    <button 
                      type="button" 
                      onClick={handleForgotPassword} 
                      className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 px-4 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)] transition-all duration-300 mt-2"
                  >
                    Sign In
                  </button>
                </form>

                <p className="animate-fade-4 mt-6 text-center text-sm text-white/70">
                  Don't have an account?{' '}
                  <button 
                    type="button" 
                    onClick={() => setIsLoginView(false)}
                    className="font-medium text-white hover:text-blue-400 transition-colors"
                  >
                    Sign up
                  </button>
                </p>
              </div>
            </div>
            
            {/* ======================= */}
            {/*       SIGN UP PANE      */}
            {/* ======================= */}
            {/* Words on RIGHT, Form on LEFT */}
            <div className="w-1/2 p-8 sm:p-12 h-full flex flex-col md:flex-row-reverse items-center justify-center gap-10 md:gap-16">
              
              {/* Left Side (Actually Right side visually due to flex-row-reverse): Branding */}
              <div className="md:w-5/12 flex flex-col items-center md:items-start text-center md:text-left">
                <div className="animate-fade-1 w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/30 shadow-lg mb-6">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="32" height="32" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="overflow-visible"
                  >
                    <path d="M3 10L12 3l9 7" className="animate-roof-logo" />
                    <path d="M5 10v11h14V10" />
                    <path d="M9 21v-6h6v6" />
                    <path d="M15 5v-2h-3v5" />
                  </svg>
                </div>
                <h1 className="animate-fade-2 text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4 leading-tight">Join <br/> Today</h1>
                <p className="animate-fade-3 text-white/70 font-light text-lg">Create a premium account to join our exclusive community.</p>
              </div>

              {/* Right Side (Actually Left side visually): Form */}
              <div className="md:w-7/12 w-full flex flex-col justify-center">
                <button 
                  type="button"
                  onClick={() => login()}
                  className="animate-fade-1 w-full flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl px-4 py-3.5 text-white font-medium transition-all duration-300 backdrop-blur-sm mb-6 group shadow-lg"
                >
                  <div className="bg-white p-1 rounded-full group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                  </div>
                  Sign up with Google
                </button>

                <div className="animate-fade-2 flex items-center mb-6">
                  <div className="flex-grow border-t border-white/20"></div>
                  <span className="px-4 text-sm text-white/50 bg-transparent">or email</span>
                  <div className="flex-grow border-t border-white/20"></div>
                </div>

                <form className="animate-fade-3 space-y-4" onSubmit={handleEmailSignup}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-white/80 mb-1.5 ml-1" htmlFor="name">Full Name</label>
                      <input 
                        id="name" 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name" 
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:bg-white/10 transition-all duration-300"
                      />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-sm font-medium text-white/80 mb-1.5 ml-1" htmlFor="email-signup">Email</label>
                      <input 
                        id="email-signup" 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email" 
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:bg-white/10 transition-all duration-300"
                      />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-sm font-medium text-white/80 mb-1.5 ml-1" htmlFor="password-signup">Password</label>
                      <div className="relative">
                        <input 
                          id="password-signup" 
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Password" 
                          className="w-full px-4 py-2.5 pr-10 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:bg-white/10 transition-all duration-300"
                        />
                        <button 
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 px-4 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)] transition-all duration-300 flex items-center justify-center gap-2 mt-4"
                  >
                    Sign up <UserPlus size={18} />
                  </button>
                </form>

                <p className="animate-fade-4 mt-6 text-center text-sm text-white/70">
                  Already have an account?{' '}
                  <button 
                    type="button" 
                    onClick={() => setIsLoginView(true)}
                    className="font-medium text-white hover:text-blue-400 transition-colors"
                  >
                    Sign in
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
