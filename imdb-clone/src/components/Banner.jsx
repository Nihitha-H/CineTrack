import React from 'react'

function Banner() {
  return (
    <div className ='w-full min-h-[65vh]  lg:min-h-screen bg-cover bg-top  flex items-end' style={{backgroundImage : `url(https://res.cloudinary.com/jerrick/image/upload/v1569958025/5d93a8896f3dfe001ea64e94.jpg)`}}>
        <div className ='text-white text-2xl text-center w-full  bg-gray-900/60 p-4'>Avengers Endgame</div>
    </div>
  )
}

export default Banner