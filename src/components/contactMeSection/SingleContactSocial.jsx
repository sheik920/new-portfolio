

const SingleContactSocial = ({ Icon,link }) => {
  return (
    <div className="text-2xl h-12 w-12 boder border-orange text-orange rounded-full p-3 flex items-center justify-center">
        <a href={link} className="Cursor-pointer">
            <Icon/>
        </a>
      
    </div>
  )
}

export default SingleContactSocial
