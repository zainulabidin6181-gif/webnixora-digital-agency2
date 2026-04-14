import { Link } from "react-router-dom"
import Button from "../../Components/Button/Button"

function Header(){
    return(
      <>
  {/* Main Navbar: Fixed top par (Height: 80px / h-20) */}
  <div className="fixed top-0 w-full h-20 flex bg-slate-900/80 backdrop-blur-md border-b border-white/10 justify-between items-center px-10 z-50">
    
    {/* Logo Section - Navbar ke mutabiq adjusted */}
    <div className="flex items-center">
      <Link to="/">
        <img 
          src="Logo.png" 
          alt="Webnixora Logo" 
          /* h-16 (64px) Navbar (80px) ke liye sabse best balance hai */
          className="h-28 w-auto object-contain transition-transform duration-300 active:scale-95" 
        />
      </Link>
    </div>

    {/* Navigation Links */}
    <div className="hidden lg:flex gap-12 items-center text-slate-300 text-lg font-medium">
      <Link to="/" className="hover:text-red-500 transition-colors">Home</Link>
      <Link to="/about" className="hover:text-red-500 transition-colors">About</Link>
      <Link to="/services" className="hover:text-red-500 transition-colors">Services</Link>
      <Link to="/ourteam" className="hover:text-red-500 transition-colors">Our Team</Link>
      <Link to="/contactus" className="hover:text-red-500 transition-colors">Contact us</Link>
    </div>

    {/* Button Section */}
    <div className="flex items-center">
      <Button />
    </div>
  </div>

  {/* Content ko navbar ke niche se start karne ke liye spacing */}
  <div className="pt-20"></div>
</>
    )
}
export default Header