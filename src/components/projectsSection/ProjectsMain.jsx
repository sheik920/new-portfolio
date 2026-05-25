import ProjectsText from "./projectsText"
import SingleProject from "./SingleProject"



const projects  = [
    {
        name:"Mini E-commerce Site",
        year:"Jan 2025",
        align:"right",
        image:"../../public/images/ecommerce.png",
        link:"https://github.com/sheik920/Mini-Ecommerce-Site",
    },
    {
        name:"AI-Thumbnail Generator",
        year:"Feb 2025",
        align:"left",
        image:"../../public/images/ai_thumbnail.png",
        link:"https://github.com/sheik920/Ai-Thumbnail-Generator",
    },
    {
        name:"Spotify Music Web App",
        year:"Mar 2025",
        align:"right",
        image:"../../public/images/spotify.png",
        link:"https://github.com/sheik920/sheik-spotify",
    },
]


const ProjectsMain = () => {
  return (
    <div id='projects' className="max-w-[1200px] mx-auto px-4">
      <ProjectsText/>
      <div className="flex flex-col gap-20 max-w-[900px] mx-auto mt-12">
        {projects.map((item,index)=>{
            return <SingleProject key={index} name={item.name} year={item.year} align={item.align} image={item.image} link={item.link}/>
        })}
      </div>
    </div>
  )
}

export default ProjectsMain
