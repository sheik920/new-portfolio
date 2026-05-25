import { HiOutlineMail } from "react-icons/hi";
import { FiPhone } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import Singleinfo from "./Singleinfo";

const Contactinfo = () => {
  return (
    <div className="flex flex-col gap-4 text-white">
        <Singleinfo text="sheikhussain192@gmail.com" Image={HiOutlineMail}/>
        <Singleinfo text="9342943375" Image={FiPhone}/>
        <Singleinfo text="sheik India" Image={ IoLocationOutline}/>
      
    </div>
  )
}

export default Contactinfo
