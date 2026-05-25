import SingleExperience from "./SingleExperience";

const experiences = [
  {
    job: "Full Stack & MERN Stack Developer",
    company: "Internship",
    date: "2025 - Present (2 Months)",
    responsibilities: [
      "Developed and deployed 8 dynamic projects using React and modern JavaScript.",
      "Implemented reusable components for scalable applications.",
      "Worked on performance optimization of web applications.",
      "Generated new ideas for better user experience.",
    ]
  }
]


const AllExperience = () => {
  return (
    <div className="flex justify-center w-full">
      {experiences.map((experience,index)=>{
        return (
          <SingleExperience key={index} experience={experience}/>
        );
      })}
      
    </div>
  )
}

export default AllExperience
