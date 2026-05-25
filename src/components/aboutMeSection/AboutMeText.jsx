import { Link } from "react-scroll";

const AboutMeText = () => {
  return (
    <div className="flex flex-col md:items-start sm:items-center md:text-left sm:text-center">
        <h2 className="text-6xl text-cyan mb-10">About Me</h2>
        <p className="text-white">I am SheikHussain, a passionate Web Developer and MERN Stack Developer with a keen eye for building dynamic and responsive web applications. Skilled in leveraging technologies like MongoDB, Express.js, React, and Node.js to create seamless user experiences and robust backend architectures. With a strong foundation in full-stack development, I excel at turning complex problems into elegant, scalable solutions. Dedicated to continuous learning and innovation in the ever-evolving field of web development.</p>
        <Link
          to="projects"
          smooth={true}
          duration={500}
          offset={-130}
          className="border border-orange rounded-full py-2 px-4 text-lg flex items-center mt-10 hover:bg-orange transition-all duration-500  cursor-pointer md:self-start sm:self-center text-white hover:text-cyan"
        >
          My project
        </Link>
    </div>
  )
}

export default AboutMeText
