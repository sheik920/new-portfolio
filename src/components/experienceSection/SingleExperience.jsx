

const SingleExperience = ({experience}) => {
  return (
    <div className="md:w-[600px] sm:h-auto sm:w-full border-2 border-orange border-solid rounded-2xl mt-12 p-8 bg-cyan/10 backdrop-blur-md shadow-[0_0_20px_rgba(255,165,0,0.2)]">
      <p className="font-bold text-cyan text-2xl">{experience.job}</p>
      <p className="text-orange text-lg mt-1">{experience.company}</p>
      <p className="text-lightGrey mt-2">{experience.date}</p>
      <ul className="list-disc mt-6 pl-6 text-white text-lg leading-relaxed">
        {experience.responsibilities.map((resp,index)=>{
          return <li key={index} className="mb-2">{resp}</li>
        })}

      </ul>
    </div>
  )
}

export default SingleExperience
