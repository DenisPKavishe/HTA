import ForgotPasswordCard from "./UI/ForgotPaaswordCard";

export default function ForgotPasswordPage() {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center p-4">
      {/* Background Image with Overlay */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-slate-900/40 z-10"></div>
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC-AnZZIQoLq20oVL_ZgvmBmyU9Rayoqv-tcIr__1Y9HtjNeMrzPKjBdjxuHggiKn61Emi4dGnpivPytmaaf3vJpycWPGX-I0pkC3PT5-7crxH5YMpPpwyqVE8ZopQqCgqd4NHC7NxsYQQyuuv1TOspwO-bkHMk6o2aVclpt7P352k5R8EM5jWNsbguC6B4jQqvKT55LagInTxmh52mDoIxg7MUkv9IgV6ODjKZIgp2rIDtaVZaMBoMCgT0JvC1YJ_sh8MR1kliWtQ')"
          }}
        />
      </div>

      {/* Main Content Card */}
      <ForgotPasswordCard />
    </div>
  );
}