function Button(){
    return(
        <>
      <button className="group relative flex items-center gap-3 bg-red-600 px-8 py-3 font-bold text-white transition-all duration-300 ease-in-out hover:bg-red-700 hover:shadow-[0_10px_20px_rgba(255,0,0,0.3)] active:scale-95 rounded-lg overflow-hidden">
        {/* Button Text */}
        <span className="relative z-10">Contact Now</span>
        {/* Arrow Icon with Animation */}
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          strokeWidth={2.5} 
          stroke="currentColor" 
          className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2 relative z-10"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
        </svg>

        {/* Glassmorphism Shine Effect */}
        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
      </button>
         </>
    )
}
export default Button