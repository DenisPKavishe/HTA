import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPasswordCard() {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        // Basic email validation
        if (!email) {
            setError('Email is required');
            return;
        }

        if (!/\S+@\S+\.\S+/.test(email)) {
            setError('Please enter a valid email address');
            return;
        }

        // Handle password reset logic here
        console.log('Password reset email sent to:', email);
        setIsSubmitted(true);
        setError('');

        // You would typically call an API here
        // await sendPasswordResetEmail(email);
    };

    return (
        <div className="relative z-20 w-full max-w-[480px] bg-white dark:bg-background-dark/95 backdrop-blur-sm shadow-2xl rounded-xl overflow-hidden border border-slate-200/20">
            <div className="p-8 md:p-10 flex flex-col items-center text-center">
                {/* Brand Identity */}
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

                {/* Header Image/Illustration Section */}
                <div className="w-full mb-8">
                    <div
                        className="w-full h-48 bg-cover bg-center rounded-lg shadow-inner"
                        style={{
                            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAmHz354_mIM0wOplVTh1Prq-0QSqXwa0xT_yVCgMmX2g6txyUSCdNJgkSHh3y-W6olYrGTynq5EpvziqNU5eKuyAR6zE7mOJFSOJOUyRnSI3q9-OBpJ-OyA7AWA6D_ar7tzuZLThIO_CcntrfhgFgLZXTl6ctjyPUBaF6zPir_VPfzIzXRx_c6LJuwyFphJbp36EEaaPqBZouNhVX72vwhA3wPIyuTeMMeUO9-PwTxorO1-_WDakb3GH1BvN6vzs4GhnT3SWxZHSA')"
                        }}
                    />
                </div>

                <div className="w-full text-left">
                    <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white mb-2">
                        Forgot Password?
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 text-base font-normal leading-relaxed mb-8">
                        No worries, it happens. Enter the email address associated with your JamboTours account and we'll send you a link to reset your password.
                    </p>

                    {isSubmitted ? (
                        <SuccessMessage email={email} />
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Email Field */}
                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                        mail
                                    </span>
                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            setError('');
                                        }}
                                        className={`w-full pl-12 pr-4 py-4 rounded-lg border ${error
                                                ? 'border-red-500 focus:ring-red-500'
                                                : 'border-slate-200 dark:border-slate-800 focus:ring-sky-400'
                                            } bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:border-transparent transition-all outline-none`}
                                        placeholder="e.g. jambo@safari.com"
                                    />
                                </div>
                                {error && (
                                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                        <span className="material-symbols-outlined text-sm">error</span>
                                        {error}
                                    </p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-lg shadow-lg shadow-sky-700 transition-all flex items-center justify-center gap-2 group"
                            >
                                <span>Send Reset Link</span>
                                <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                                    send
                                </span>
                            </button>
                        </form>
                    )}

                    {/* Back to Login Link */}
                    <div className="mt-8 flex justify-center">
                        <Link
                            to="/login"
                            className="flex items-center gap-2 text-sky-400 font-semibold hover:text-sky-500 transition-colors"
                        >
                            <span className="material-symbols-outlined text-sm">arrow_back</span>
                            <span>Back to Login</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Footer Decorative Element */}
            <div className="h-1.5 w-full bg-gradient-to-r from-primary via-primary/50 to-primary"></div>
        </div>
    );
}

// Success Message Component
function SuccessMessage({ email }) {
    return (
        <div className="text-center py-4">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-3xl">
                    check_circle
                </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Check Your Email
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                We've sent a password reset link to:
            </p>
            <p className="text-white font-semibold text-sm bg-sky-400 py-2 px-4 rounded-lg inline-block">
                {email}
            </p>
            <p className="text-slate-500 dark:text-slate-500 text-xs mt-4">
                Didn't receive it? Check your spam folder or{' '}
                <Link to='/forgot-password'>
                    <button
                        onClick={() => window.location.reload()}
                        className="text-sky-400 hover:underline"
                    >
                        try again
                    </button>
                </Link>
            </p>
        </div>
    );
}