import Header from "../../Layout/Header/Header"
import Hero from "./Hero/Hero"
import About from "../About/About"
import Services from '../Services/Services'
import WhyChooseUs from "../WhyChooseUs/WhyChooseUs"
import OurTeam from "../OurTeam/OurTeam"
import CTASection from "../CTASection/CTASection"
import Testimonials from "../Testimonials/Testimonials"
import Contactus from "../Contactus/Contactus"
import Footer from "../../Layout/Footer/Footer"
function Home(){
    return(
        <>
        
        <div> 
           <Hero />
           <About />
           <Services />
           <WhyChooseUs />
           <OurTeam />
           <CTASection />
           <Testimonials />
           <Contactus />
           <Footer />
        </div>
        </>
    )
}
export default Home