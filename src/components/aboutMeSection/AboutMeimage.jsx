

const AboutMeimage = () => {
  return (
    <div className="h-[400px] w-[300px] relative">
        <div className="h-[400px] w-[300px] rounded-[100px] absolute overflow-hidden">
            <img src="../../public/images/my-profile.jpg" 
            alt="about me image"
            className="h-full w-full object-cover object-top"
            />
        </div>
        <div className="h-[400px] w-[250px] bg-orange absolute bottom-[-30px] left-[-30px] rounded-bl-[120px] rounded-tr-[120px] rounded-br-[20px] rounded-tl-[20px] -z-10">

        </div>
      
    </div>
  )
}

export default AboutMeimage
