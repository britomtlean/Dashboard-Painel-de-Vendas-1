import React from 'react'
import { Link } from 'react-router-dom'
import { useRef } from 'react'
import { postCadastrar } from '../APIS/axios/cadastroAPI'
import { useNavigate } from 'react-router-dom'

const Cadastro = () => {

    const refNome = useRef();
    const refCpf = useRef();
    const refSenha = useRef();
    const navigate = useNavigate();



    const handleCadastrar = async (e) => {
        e.preventDefault()

        try {
            const newCadastro = {
                nome: refNome.current.value,
                cpf: refCpf.current.value,
                senha: refSenha.current.value
            }
            const next = await postCadastrar(newCadastro)
            //console.log(next)
            if (next == true) {
                navigate('/login')
            }
        } catch (err) {
            alert('Erro em handleCadastrar')
        }

    }


    return (
        <section className='flex flex-col justify-center items-center'>

            <div className='relative -top-35 -left-180'>
                <button className=' border-2 border-gray-950 rounded-full p-4 bg-green-800 text-blue-50 opacity-85 hover:opacity-100'><Link to='/'>Voltar</Link></button>
            </div>

            <div className='relative -top-10'>
                <h2 className='font-bold text-5xl text-center'>Cadastro</h2>
            </div>

            <form onSubmit={handleCadastrar} className='w-[500px] h-[400px] mx-auto p-[20px] flex gap-5 flex-col border-b-2 justify-center items-center'>
                <div className=" text-center w-full">
                    <input ref={refNome} type="text" id="nome" name="nome" placeholder='Nome' required className='bg-amber-50 border-2 rounded-lg py-[8px] px-[4px] w-full' />
                </div>

                <div className=" text-center w-full">
                    <input ref={refCpf} type="text" id="cpf" name="cpf" placeholder='cpf' required className='bg-amber-50 border-2 rounded-lg py-[8px] px-[4px] w-full' />
                </div>

                <div className=" text-center w-full">
                    <input ref={refSenha} type="password" id="senha" name="senha" placeholder='senha' required className='bg-amber-50 border-2 rounded-lg py-[8px] px-[4px] w-full' />
                </div>

                <div className=" text-center w-full">
                    <button type="submit" className='bg-cyan-400 border-2 rounded-lg py-[8px] px-[4px] w-full opacity-85 hover:opacity-100 hover:cursor-pointer font-bold text-[20px]' >Cadastrar</button>
                </div>
                <div className='w-full text-blue-950 hover:underline'>
                    <Link className='' to="/login">Já possui Login?</Link>
                </div>
            </form>

        </section >


    )
}

export default Cadastro