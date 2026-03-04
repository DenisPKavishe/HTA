import NewPasswordCard from "./UI/NewPasswordCard";

export default function NewPasswordPage() {
  return (
    <div 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-4"
      style={{
        backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDd6p9xn9XY9PL2xX1Io4-SmyDl7YrCs37LXSd3CFbY_tK9JM6XqFEJABsPd__bj5uMQTgpXawEwojynUKBXdI2oY09dE9DOa6pehsy_BpAcv0mOVaM4l-cS13GM8Ld9YnMFd1d6wvc7aNpReOIKVB3MxCl9Po1y220jawPTuIXVhMCLoISdfWlG1t8NFHdNNcbc4dWb19wwyZ1TENC8oWGmgCNmgLED0_93g2A1nFiCc604zjp-rslwmENk3WX2EIIC-Wxy10qZ74')"
      }}
    >

      {/* Central Card Container */}
      <NewPasswordCard />
      
    </div>
  );
}