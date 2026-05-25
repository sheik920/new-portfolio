import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { FaReact } from "react-icons/fa";
import { FaPython } from "react-icons/fa";
import { DiMongodb } from "react-icons/di";
import { RiTailwindCssFill } from "react-icons/ri";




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


const AllSkillsSM = () => {
  return (
    <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-12 my-12">
        {skills.map((item,index)=>{
            return <div key={index} className="flex flex-col items-center">
                <item.icon className="text-7xl text-orange"/>
                <p className="text-center mt-4 text-white">{item.skill}</p>
                </div>
        })}
      
    </div>
  )
}

export default AllSkillsSM
