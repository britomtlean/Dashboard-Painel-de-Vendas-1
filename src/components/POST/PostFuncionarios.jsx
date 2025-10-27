import React from 'react'
import { useState } from 'react'
import { postFuncionarios } from '../../APIS/axios/funcionariosAPI'

const PostFuncionarios = () => {

    const cargos = ['Admin', 'Funcionario']

    const [nome, setNome] = useState("")
    const [cpf, setCpf] = useState("")
    const [contato, setContato] = useState("")
    const [cargo, setCargo] = useState()

    const postHandle = async (e) => {
        e.preventDefault()

        const newFuncionario = {
            nome,
            cpf,
            contato,
            cargo
        }
        try {
            await postFuncionarios(newFuncionario)
        } catch {
            alert("Erro em postHandle")
        }

        setContato("")
        setCpf("")
        setNome("")
    }

    return (
        <form className='flex flex-col gap-5 justify-center items-center flex-wrap h-[65vh] w-[60vw] py-5 px-7 text-center bg-radial from-gray-400 to-gray-500 rounded-[10px] hover:border-1 border-cyan-400 hover:shadow-[0_0_80px_2px_rgba(100,197,223,0.2)] inset-shadow-sm transition delay-150 duration-300 ease-in-out' onSubmit={''} encType='multipart/form-data'>
            <h1 className='text-[30px] text-black font-bold'>Cadastrar Funcionario</h1>
            <div className='flex gap-3.5'>
                <input onChange={(e) => {''}} value={''} type="text" placeholder='Digite o nome do produto' className='bg-indigo-200 shadow rounded-lg py-[0.5rem] px-[0.25rem] w-[15vw]' required />
                <input onChange={(e) => {''}} value={''} type="text" placeholder='Detalhes do produto' className='bg-indigo-200 shadow rounded-lg py-[0.5rem] px-[0.25rem] w-[15vw]' required />
            </div>
            <div className='flex gap-3.5'>
                <input onChange={(e) => {'' }} value={''} type="text" placeholder='Valor do produto' className='bg-indigo-200 shadow rounded-lg py-[0.5rem] px-[0.25rem] w-[15vw]' required />
                <input onChange={(e) => { '' }} value={''} type="text" placeholder='Estoque do produto' className='bg-indigo-200 shadow rounded-lg py-[0.5rem] px-[0.25rem] w-[15vw]' required />
            </div>

            <div className="w-[35dvw] max-w-md">
                <label
                    htmlFor="file-upload"
                    className="flex items-center justify-center px-4 py-2 bg-indigo-700 text-white font-semibold rounded-[10px] cursor-pointer shadow-md ">
                    <input type="file" className='flex text-center justify-center items-center' />
                </label>
            </div>
            <div>
                <button type='submit' value='Enviar' className='bg-indigo-700 text-white shadow-lg shadow-black/55 rounded-lg py-[0.5rem] px-[0.25rem] w-[20vw] opacity-85 hover:opacity-100 hover:cursor-pointer hover:shadow-cyan-300/70 font-bold text-[1.2rem]'>Cadastrar</button>
            </div>
        </form>
    )
}

export default PostFuncionarios