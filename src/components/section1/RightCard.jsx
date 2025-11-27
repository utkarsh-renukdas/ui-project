import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
    console.log(props.tag);
  return (
    <div className='h-full w-80 rounded-4xl bg-red-500 overflow-hidden relative shrink-0'>
        <img src={props.img} alt="" className='h-full w-full object-cover'/>
        <RightCardContent intro={props.intro} tag={props.tag} id={props.id}/>
    </div>
  )
}

export default RightCard