import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <section className="flex flex-col items-center justify-center gap-5 ">

            <div>
                <h1 className="text-6xl font-bold">Bem Vindo</h1>
            </div>

            <div>
                <h2 className="text-3xl">O que você deseja?</h2>
            </div>

            <div className="flex gap-4">
                <button className="bg-blue-600 text-white rounded hover:bg-blue-700 transition w-30 h-8">
                    <Link to="/login">Login</Link>
                </button>
                <button className="bg-green-600 text-white rounded hover:bg-green-700 transition w-30 h-8">
                    <Link to="/cadastro">Cadastrar</Link>
                </button>
            </div>
        </section>
    )
}

export default Home