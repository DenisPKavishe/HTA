// export default function Hero() {
//   return (
//     <section className="relative h-screen flex items-center justify-center overflow-hidden">
//       {/* Background Image */}
//       <div className="absolute inset-0 z-0">
//         <div className="absolute inset-0 bg-slate-900/40 z-10" />
//         <img
//           className="w-full h-full object-cover"
//           src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd6p9xn9XY9PL2xX1Io4-SmyDl7YrCs37LXSd3CFbY_tK9JM6XqFEJABsPd__bj5uMQTgpXawEwojynUKBXdI2oY09dE9DOa6pehsy_BpAcv0mOVaM4l-cS13GM8Ld9YnMFd1d6wvc7aNpReOIKVB3MxCl9Po1y220jawPTuIXVhMCLoISdfWlG1t8NFHdNNcbc4dWb19wwyZ1TENC8oWGmgCNmgLED0_93g2A1nFiCc604zjp-rslwmENk3WX2EIIC-Wxy10qZ74"
//           alt="Stunning sunset view over the Serengeti plains with acacia trees"
//         />
//       </div>

//       {/* Content */}
//       <div className="bg-sky-400 border-2 border-sky-700 rounded-full px-8 py-4">
//           <span className="text-white font-bold text-xl sm:text-2xl md:text-3xl">
//             HedescoToursAgency
//           </span>
//         </div>
//       <div className="relative z-20 text-center px-4 max-w-4xl">
        
//         <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
//           Experience the Heart <br /> of <span className="text-sky-400">Tanzania</span>
//         </h1>
//         <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
//           Unforgettable Safaris, Kilimanjaro Treks, and Zanzibar Escapes with the local experts.
//         </p>
//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//           <button className="bg-sky-400 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2">
//             Book Your Adventure{" "}
//             <span className="material-symbols-outlined">arrow_forward</span>
//           </button>
//           <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all">
//             View Packages
//           </button>
//         </div>
//       </div>

//       {/* Scroll Indicator */}
//       <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
//         <i class="fa-whiteboard fa-semibold fa-angle-down"></i>
//       </div>
//     </section>
//   );
// }



export default function Hero() {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-slate-900/40 z-10" />
        <img
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd6p9xn9XY9PL2xX1Io4-SmyDl7YrCs37LXSd3CFbY_tK9JM6XqFEJABsPd__bj5uMQTgpXawEwojynUKBXdI2oY09dE9DOa6pehsy_BpAcv0mOVaM4l-cS13GM8Ld9YnMFd1d6wvc7aNpReOIKVB3MxCl9Po1y220jawPTuIXVhMCLoISdfWlG1t8NFHdNNcbc4dWb19wwyZ1TENC8oWGmgCNmgLED0_93g2A1nFiCc604zjp-rslwmENk3WX2EIIC-Wxy10qZ74"
          alt="Stunning sunset view over the Serengeti plains with acacia trees"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl">
        {/* Smaller Badge */}
        <div className="inline-block mt-20 mb-4">
          <div className="bg-sky-400 border border-sky-700 rounded-full px-4 py-1.5 ml-0 shadow-lg">
            <span className="text-white font-semibold text-xs sm:text-sm md:text-base tracking-wide">
              HedescoToursAgency
            </span>
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 leading-tight">
          Experience the Heart <br /> of <span className="text-sky-400">Tanzania</span>
        </h1>
        <p className="text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto font-medium px-4">
          Unforgettable Safaris, Kilimanjaro Treks, and Zanzibar Escapes with the local experts.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
          <button className="bg-sky-400 text-slate-900 px-6 py-3 md:px-8 md:py-4 rounded-xl font-bold text-base md:text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-lg">
            Book Your Adventure{" "}
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </button>
          <a href="/packages">
          <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-6 py-3 md:px-8 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-white/20 transition-all">
            View Packages
          </button>
          </a>
        </div>
      </div>

      
    </section>
  );
}