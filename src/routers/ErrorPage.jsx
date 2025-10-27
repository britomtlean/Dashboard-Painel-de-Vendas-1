import React from 'react'
import { Link, useRouteError } from 'react-router-dom'

const ErrorPage = () => {

  const error = useRouteError()
  console.error(error)

  return (

    <div className='h-svh flex flex-col justify-center items-center'>
      <h1 className='font-bold text-[120px]'>Ops!</h1>
      <p className='font-medium text-[50px]'>Página não encontrada :(</p>

      <Link className='text-3x1 text-white opacity-85 hover:opacity-100 hover:cursor-pointer py-4 px-8  bg-cyan-700 my-6 rounded-[12px] animate-bounce' to="/">Home</Link>

    </div>
  )
}

export default ErrorPage