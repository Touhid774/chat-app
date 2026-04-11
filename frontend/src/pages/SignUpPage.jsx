import React, { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import AnimatedBorder from "../components/AnimatedBorder";
import {
  LoaderIcon,
  Lock,
  MailIcon,
  MessageCircleIcon,
  UserIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const { isSigningUp, signup } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    signup(formData);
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
                    Create Account
                  </h2>
                  <p className=" text-slate-400">Sign up for new account</p>
                </div>
                {/* from */}
                <form onSubmit={handleSubmit} className=" space-y-6 ">
                  {/* Full Name  */}
                  <div>
                    <label className="auth-input-label">Full Name</label>
                    <div className=" relative">
                      <UserIcon className="auth-input-icon" />
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        className="input"
                        placeholder="Jhon doe"
                      />
                    </div>
                  </div>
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
                    disabled={isSigningUp}
                  >
                    {isSigningUp ? (
                      <LoaderIcon className=" w-full h-5 animate-spin text-center" />
                    ) : (
                      "Create Account"
                    )}
                  </button>
                </form>
                <div className=" mt-6 text-center">
                  <Link to="/login" className="auth-link">
                    If you have an account ? Login
                  </Link>
                </div>
              </div>
            </div>
            {/* from Right side  */}
            <div className=" w-1/2 hidden md:flex items-center justify-center p-6 bg-gradient-to-bl from-slate-800/20 to-transparent">
              <div>
                <img
                  src="/signup.png"
                  alt="People using mobile devices"
                  className=" w-full h-auto object-contain"
                />
                <div className=" mt-6 text-center">
                  <h3 className=" text-xl font-medium text-cyan-500">
                    start your journey today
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

export default SignUpPage;
