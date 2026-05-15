import React from 'react'

const Cards = ({informacion}) => {
    if (!informacion || !informacion.title) {
         return <h1>Cargando..............</h1>
    }
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border flex items-center gap-4 hover:bg-gray-50 transition">
  <span className="bg-blue-500 text-white text-sm font-bold px-3 py-1 rounded-full">
    {informacion?.id}
  </span>

  <p className="text-gray-700">
    {informacion?.title}
  </p>

  <span className={informacion.completed? "bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full": "bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full"}>
    {informacion?.completed} {informacion.completed? 'True': 'False'}
  </span>
</div>
  )
}

export default Cards