import React from 'react'
import { Link } from 'react-router-dom'
import { postLogin } from '../APIS/axios/loginAPI'
import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

    const refCpf = useRef();
    const refSenha = useRef();

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault()

        try {
            const login = {
                cpf: refCpf.current.value,
                senha: refSenha.current.value
            }
            const next = await postLogin(login)
            //console.log(next)
            if(next == true) {
              navigate('/dashboard')
            }
        } catch (err) {
            alert('Erro em handleLogin')
        }

    }

  return (
    <section className='flex flex-col justify-center items-center'>

      <div className='relative -top-35 -left-180'>
        <button className=' border-2 border-gray-950 rounded-full p-4 bg-cyan-500 text-black opacity-85 hover:opacity-100'>
          <Link to='/'>Voltar</Link></button>
      </div>

      <div className='relative -top-10'>
        <h2 className='font-bold text-5xl text-center'>Login</h2>
      </div>

        <form onSubmit={handleLogin} className='w-[500px] h-[400px] mx-auto p-[20px] flex gap-5 flex-col border-b-2 justify-center items-center'>
          <div className=" text-center w-full">
            <input ref={refCpf} type="text" id="cpf" name="cpf" placeholder='CPF' required className='bg-amber-50 border-2 rounded-lg py-[8px] px-[4px] w-full' />
          </div>

          <div className=" text-center w-full">
            <input ref={refSenha} type="password" id="senha" name="senha" placeholder='Senha' required className='bg-amber-50 border-2 rounded-lg py-[8px] px-[4px] w-full' />
          </div>

          <div className=" text-center w-full">
            <button className='bg-cyan-400 border-2 rounded-lg py-[8px] px-[4px] w-full opacity-85 hover:opacity-100 hover:cursor-pointer font-bold text-[20px]' type="submit">Entrar</button>
          </div>

          <div className='w-full text-blue-950 hover:underline'>
            <Link className='' to="/cadastro">Não possui cadastro?</Link>
          </div>
        </form>

    </section>
  )
}

export default Login