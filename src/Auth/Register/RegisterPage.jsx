import RegisterBrand from "./UI/RegisterBrand";
import RegisterForm from "./UI/RegisterForm";

export default function RegisterPage(){
    return (
    <>
      {/* Background Hero Section */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-slate-900/40 z-10"></div>
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuALl92xvIzME8r6lCpAd-MOSxeqe7wjIZsZ5lJ4K8-D3fWDacGSoWn9BQEx0UZd9byYXuacfYQmDkIKVinYCKZ1b5TIEdE_WEB4Vv6qWJiVczcZiHRkpyDQ2Hnl-y-d_h136Hmlf5qxxQ5_ByVn0hH_T1umzwyMOMIhzB56ZvxkyHcfDUzo8QZVoWWqcNlgQosEDvOP4H93rjwk46PgceCP6wUy3UpGTW39f8aRYIq0TImNtVJzcwgbVVP5f5lrPVNwrWIhSIwhm8E')"
          }}
        />
      </div>

      {/* Main Content */}
      <main className="relative z-20 flex min-h-screen items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-[1100px] grid lg:grid-cols-2 bg-white/95 dark:bg-background-dark/95 backdrop-blur-md rounded-xl overflow-hidden shadow-2xl">
          <RegisterBrand />
          <RegisterForm />
        </div>
      </main>
    </>
  );
}