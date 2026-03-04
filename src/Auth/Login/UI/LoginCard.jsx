import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function LoginCard() {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle login logic here
        console.log('Login submitted:', formData);
    };

    return (
        <div className="relative w-full max-w-[480px] bg-white/95 dark:bg-background-dark/95 backdrop-blur-md rounded-xl shadow-2xl overflow-hidden border border-white/20">
            <div className="p-8 md:p-10 flex flex-col">
                {/* Brand Logo / Name */}
                <div className="flex items-center gap-2 mb-8">
                    <Link to="/" >
                        <div className="flex items-center gap-2 group">

                            <img
                                src="/logo.svg"
                                alt="JamboTours"
                                className="w-10 h-10 logo-sky-400" // This makes the SVG white if it's dark
                            />
                            <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-sky-600 to-sky-400 bg-clip-text text-transparent">
                                HedescoTours
                            </span>
                        </div>
                    </Link>
                </div>

                {/* Welcome Text */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white leading-tight">Welcome back</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">Ready for your next Tanzanian adventure?</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Email Field */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                            Email Address
                        </label>
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                mail
                            </span>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 h-14 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-sky-500 focus:ring-2 focus:ring-sky-500 transition-all outline-none"
                                placeholder="name@example.com"
                                required
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-center">
                            <label htmlFor="password" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                                Password
                            </label>
                            <Link to="/forgot-password" className="text-xs font-bold text-sky-400 hover:underline">
                                Forgot Password?
                            </Link>
                        </div>
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                lock
                            </span>
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full pl-12 pr-12 h-14 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-sky-500 focus:ring-2 focus:ring-sky-500 transition-all outline-none"
                                placeholder="••••••••"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-400 transition-colors"
                            >
                                <span className="material-symbols-outlined">
                                    {showPassword ? 'visibility_off' : 'visibility'}
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-sky-400 hover:bg-sky-800 text-white font-bold py-4 rounded-lg shadow-lg shadow-sky-900 transition-all active:scale-[0.98]"
                    >
                        Sign In
                    </button>
                </form>

                {/* Registration Link */}
                <p className="text-center mt-10 text-slate-600 dark:text-slate-400 text-sm">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-sky-400 font-bold hover:underline">
                        Register now
                    </Link>
                </p>
            </div>

            {/* Bottom Accent Bar */}
            <div className="h-1.5 w-full bg-sky-400"></div>
        </div>
    );
}