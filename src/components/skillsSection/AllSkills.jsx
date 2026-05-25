import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { FaReact } from "react-icons/fa";
import { FaPython } from "react-icons/fa";
import { DiMongodb } from "react-icons/di";
import { RiTailwindCssFill } from "react-icons/ri";
import SingleSkill from "./SingleSkill";
import {motion} from "framer-motion";
import  { fadeIn } from "../../framerMotion/variants";



const skills = [
    {
        skill:"HTML",
        icon:FaHtml5,
    },
    {
        skill:"css",
        icon:FaCss3Alt,
    },

    {
        skill:"javaScript",
        icon:IoLogoJavascript,
    },

    {
        skill:"TailWindCss",
        icon:RiTailwindCssFill,
    },
    {
        skill:"Reactjs",
        icon:FaReact,
    },
    {
        skill:"MongoDb",
        icon:DiMongodb,
    },
    {
        skill:"python",
        icon:FaPython,
    },

];


const AllSkills = () => {
  return (
    <div>
        <div className="flex items-center justify-center relative gap-2 max-w-[1200px] mx-auto">
            {skills.map((item,index)=>{
                return (
                    <motion.div
                    key={index}
                    variants={fadeIn("up") }
                    initial="hidden"
                    whileInView="show"
                    viewport={{once:false,amount:0}}
                    >



                 <SingleSkill
                  key={index} 
                  text={item.skill} 
                  imgSvg={<item.icon/>} 
                  />
                 </motion.div>
                );

            })}
        </div>
      
    </div>
  )
}

export default AllSkills
