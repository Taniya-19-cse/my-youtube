import React from 'react'

const Button = ({name}) => {
  return (
    <div className=' '>
        <button className='bg-gray-100 px-5 py-2 m-2 rounded-lg whitespace-nowrap'>{name}</button>
    </div>
    
  )
}

export default Button