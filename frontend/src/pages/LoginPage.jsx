import React, { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import AnimatedBorder from "../components/AnimatedBorder";
import { LoaderIcon, Lock, MailIcon, MessageCircleIcon } from "lucide-react";
import { Link } from "react-router-dom";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { isLoggedIn, login } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData);
  };
  return (
    <div className=" flex items-center justify-center p-4 w-full bg-slate-900">
      <div className=" relative w-full max-w-6xl md:h-[700px] h-[650px]">
        <AnimatedBorder>
          <div className=" w-full flex flex-col, md:flex-row">
            <div className=" md:w-1/2 p-8 flex items-center justify-center md:border-r border-slate-600/30">
              <div className="w-full max-w-md">
                {/* heading  */}
                <div className=" text-center mb-8">
                  <MessageCircleIcon className=" w-12 h-12 mb-4 mx-auto text-slate-400" />
                  <h2 className=" text-2xl font-bold text-slate-200 mb-2">
                    Welcome Back
                  </h2>
                  <p className=" text-slate-400">
                    Login to access your account
                  </p>
                </div>
                {/* from */}
                <form onSubmit={handleSubmit} className=" space-y-6 ">
                  {/* Email  */}
                  <div>
                    <label className="auth-input-label">Email</label>
                    <div className=" relative">
                      <MailIcon className="auth-input-icon" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="input"
                        placeholder="Jhon@gmail.com"
                      />
                    </div>
                  </div>
                  {/* password  */}
                  <div>
                    <label className="auth-input-label">Password</label>
                    <div className=" relative">
                      <Lock className="auth-input-icon" />
                      <input
                        type="password"
                        value={formData.password}
                        onChange={(e) =>
                          setFormData({ ...formData, password: e.target.value })
                        }
                        className="input"
                        placeholder="Enter the password"
                      />
                    </div>
                  </div>
                  {/* submin button  */}
                  <button
                    className="auth-btn"
                    type="submit"
                    disabled={isLoggedIn}
                  >
                    {isLoggedIn ? (
                      <LoaderIcon className=" w-full h-5 animate-spin text-center" />
                    ) : (
                      "Sign In"
                    )}
                  </button>
                </form>
                <div className=" mt-6 text-center">
                  <Link to="/signup" className="auth-link">
                    Don't have an account ? Signup
                  </Link>
                </div>
              </div>
            </div>
            {/* from Right side  */}
            <div className=" w-1/2 hidden md:flex items-center justify-center p-6 bg-gradient-to-bl from-slate-800/20 to-transparent">
              <div>
                <img
                  src="/login.png"
                  alt="People using mobile devices"
                  className=" w-full h-auto object-contain"
                />
                <div className=" mt-6 text-center">
                  <h3 className=" text-xl font-medium text-cyan-500">
                    Connect Anytime, Anywhere
                  </h3>
                  <div className=" mt-4 flex justify-center gap-4">
                    <span className="auth-badge">Free</span>
                    <span className="auth-badge">Easy</span>
                    <span className="auth-badge">Set up</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedBorder>
      </div>
    </div>
  );
};

export default LoginPage;
