import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 p-6 h-full w-full flex flex-col justify-between'>
            <h2 className='bg-white rounded-full font-bold h-10 w-10 flex justify-center items-center'>{props.id+1}</h2>
           <div>
        <p className='text-shadow-2xs text-xl leading-normal text-white mb-10'>{props.intro}</p>
            <div className='flex justify-between'>
                <button className='bg-blue-600 text-white py-2 font-semibold px-4 rounded-full text-lg'>{props.tag}</button>
                <button className='bg-blue-600 px-4 py-2 rounded-full text-xl'>
                <i className="ri-arrow-right-line"></i>
            </button>
        </div>
    </div>
         </div>
  )
}

export default RightCardContent