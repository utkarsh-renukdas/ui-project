import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id="right" className='h-full flex flex-nowrap gap-10  overflow-x-auto w-2/3 p-6'>
        {
            props.users.map((ele,idx)=>{
                return <RightCard key={idx} id={idx} img={ele.img} intro={ele.intro} tag={ele.tag}/>
            })
        }
    </div>
  )
}

export default RightContent