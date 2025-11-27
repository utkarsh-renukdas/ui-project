import React from 'react'
import Navbar from './Navbar'
import PageOneContent from './PageOneContent'

export const Section1 = (props) => {
  return (
    <div className='h-screen w-full'>
        <Navbar/>
        <PageOneContent users={props.users}/>
    </div>
  )
}
