import Experienceinfo from "./Experienceinfo"


const ExperienceTopLeft = () => {
  return (
    <div className="flex flex-col gap-6 w-[300px]" >
        <p className="text-orange font-bold uppercase text-3xl font-special text-center">since 2025</p>
        <div className="flex justify-center items-center gap-4">
            <Experienceinfo number="2" text='Months'/>
            <p className="font-bold text-6xl text-lightBrown">-</p>
            <Experienceinfo number="8" text='Projects'/>

            <Experienceinfo/>

        </div >
        <p className="text-center text-white">With 2 months of internship experience building dynamic and user-friendly web applications</p>
        <Experienceinfo number="$100k" text="Max Budget"/>
      
    </div>
  )
}

export default ExperienceTopLeft
