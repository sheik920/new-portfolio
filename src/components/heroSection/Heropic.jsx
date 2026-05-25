import { PiHexagonThin } from "react-icons/pi";
import {motion} from "framer-motion";
import  { fadeIn } from "../../framerMotion/variants";

const Heropic = () => {
  return (
    <motion.div 
    variants={fadeIn("left", 0.2)}
    initial="hidden"
    whileInView="show"
    viewport={{once:false,amount:0}}

    className="h-full flex items-center justify-center">
      <div className="drop-shadow-[0_0_20px_rgba(0,255,255,0.8)] z-10">
        <div className="h-[280px] w-[280px] md:h-[350px] md:w-[350px] bg-gradient-to-r from-cyan to-orange flex items-center justify-center" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}>
          <img src="../../public/images/my-profile.jpg"
               alt="Sheik Hussain"
               className ="h-[96%] w-[96%] object-cover"
               style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}/>
        </div>
      </div>
      <div className="absolute -z-10 flex justify-center items-center animate-pulse">
      <PiHexagonThin  className="md:h-[90%] sm:h-[120%] min-h-[600px] w-auto text-cyan blur-md animate-[spin_20s_linear_infinite]"/>
      </div>
    </motion.div>
  )
}

export default Heropic
