import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PasswordRequirements from './PasswordRequirements';

export default function NewPasswordCard() {
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        newPassword: '',
        confirmPassword: ''
    });
    const [requirements, setRequirements] = useState({
        length: false,
        uppercase: false,
        numberOrSymbol: false
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (name === 'newPassword') {
            // Check password requirements
            setRequirements({
                length: value.length >= 8,
                uppercase: /[A-Z]/.test(value),
                numberOrSymbol: /[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value)
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle password reset logic here
        if (formData.newPassword !== formData.confirmPassword) {
            alert("Passwords don't match!");
            return;
        }
        console.log('Password reset submitted:', formData);
    };

    return (
        <div className="relative w-full max-w-md">
            <div className="bg-white/95 dark:bg-background-dark/95 backdrop-blur-md rounded-xl shadow-2xl overflow-hidden border border-white/20">
                {/* Card Header/Logo */}
                <div className="pt-10 pb-6 px-8 flex flex-col items-center">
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
                    <h2 className="text-2xl font-bold text-center mb-2">Set New Password</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-center text-sm">Create a strong password to secure your account.</p>
                </div>

                {/* Form Content */}
                <form onSubmit={handleSubmit} className="px-8 pb-10 space-y-6">
                    {/* New Password Field */}
                    <div className="space-y-2">
                        <label htmlFor="newPassword" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                            New Password
                        </label>
                        <div className="relative group">
                            <input
                                id="newPassword"
                                name="newPassword"
                                type={showNewPassword ? 'text' : 'password'}
                                value={formData.newPassword}
                                onChange={handleChange}
                                className="w-full h-12 bg-white border border-ray-900 rounded-lg px-4 pr-12 focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all outline-none dark:bg-slate-800/50 dark:border-slate-700"
                                placeholder="Enter new password"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-400 transition-colors"
                            >
                                <span className="material-symbols-outlined text-[20px]">
                                    {showNewPassword ? 'visibility_off' : 'visibility'}
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* Confirm Password Field */}
                    <div className="space-y-2">
                        <label htmlFor="confirmPassword" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                            Confirm New Password
                        </label>
                        <div className="relative group">
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type={showConfirmPassword ? 'text' : 'password'}
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="w-full h-12 bg-white border border-ray-900 rounded-lg px-4 pr-12 focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all outline-none dark:bg-slate-800/50 dark:border-slate-700"
                                placeholder="Confirm your password"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-400 transition-colors"
                            >
                                <span className="material-symbols-outlined text-[20px]">
                                    {showConfirmPassword ? 'visibility_off' : 'visibility'}
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* Password Requirements */}
                    <PasswordRequirements requirements={requirements} />

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full h-12 bg-sky-400 hover:bg-sky-500 text-white font-bold rounded-lg shadow-lg shadow-sky-700 transition-all active:scale-[0.98]"
                    >
                        Reset Password
                    </button>

                    {/* Back Link */}
                    <div className="mt-8 flex justify-center">
                        <Link
                            to="/login"
                            className="flex items-center gap-2 text-sky-400 font-semibold hover:text-sky-500 transition-colors"
                        >
                            <span className="material-symbols-outlined text-sm">arrow_back</span>
                            <span>Back to Login</span>
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}