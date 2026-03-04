import LoginCard from "./UI/LoginCard";

export default function LoginPage() {
  return (
    <div 
      className="relative min-h-screen w-full flex items-center justify-center bg-cover bg-center bg-no-repeat p-4 md:p-8"
      style={{
        backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC9HfIAzlOrhw46uoRkx8AaoUmFglcnw5Mu55X8QxjtMH3Wzyxm3EOWIZy6wbs-t2DAtxpQ2YVrP-XavytaCVJyAL2RkLUi6-_pxvjiCtrmiPPPoj7fBxyMGFv0VZp0Zo5_SYIAwW4VjIiFWoQcr9aS2dp6IV-Z4ad8e5wH7o36SM6NgOeBtGJaj9i5AEZRugWJ4v3fv-Onjlr67M_L8fKt5Rm_iup5HmqfJxieJIVCM00XPxy_he6-12jgbuANA69-wwgJoH0qeA8')"
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"></div>
      
      {/* Login Card */}
      <LoginCard />
    </div>
  );
}