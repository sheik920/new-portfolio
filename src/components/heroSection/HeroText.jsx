import {motion} from "framer-motion";
import  { fadeIn } from "../../framerMotion/variants";

const HeroText = () => {
  return (
    <div className="flex flex-col gap-4 h-full justify-center md:text-left sm:text-center">
        <motion.h2
        variants={fadeIn("down", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{once:false,amount:0}}
         className="lg:text-2xl sm:text-xl uppercase text-cyan">software developer</motion.h2>

        <motion.h1
        variants={fadeIn("right", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{once:false,amount:0}}
         className="md:text-[2.8rem] lg:text-6xl sm:text-4xl font-bold font-special text-orange">Sheik HUssain

        </motion.h1>
        <motion.p
        variants={fadeIn("up", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{once:false,amount:0}}
         className="text-lg mt-4 text-white">
            A passionate  developerrole and Instructor
            <br/>
             with 2 years of experience.
        </motion.p>
        <motion.a
          variants={fadeIn("up", 0.4)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0 }}
          href="/resume.jpg"
          target="_blank"
          download="Sheik_Hussain_Resume.jpg"
          className="mt-6 px-8 py-3 w-max rounded-full text-xl font-bold text-white border-cyan border flex items-center gap-2 bg-gradient-to-r from-cyan to-orange hover:border-orange hover:scale-110 transition-all duration-500 hover:shadow-[0_0_20px_rgba(0,255,255,0.6)] cursor-pointer md:mx-0 sm:mx-auto"
        >
          RESUME
        </motion.a>
      
    </div>
  )
}

export default HeroText
