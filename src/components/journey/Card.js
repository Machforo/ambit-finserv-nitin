import React from 'react'

const Card = ({Id,Ref}) => {
  return (
    <div ref = {Ref} id = {Id} className="bg-red-500 p-4 rounded-full text-white text-center w-24 h-24">
    <h1 className="font-bold mt-2">Hello, Circle!</h1>
  </div>
  )
}

export default Card
