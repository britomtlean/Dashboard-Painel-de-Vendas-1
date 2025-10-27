import { useState } from 'react'
import { useEffect } from 'react'
import { getProdutos } from '../../APIS/axios/produtosAPI'
import { Link } from "react-router-dom"
import { useContext } from 'react'
import { ComponenteContext } from '../../context/ComponenteContext'

const ListaProdutos = () => {

  const [busca, setBusca] = useState("")
  const [items, setItems] = useState([])
  const { componente, setComponente } = useContext(ComponenteContext)

  /***************************************************************************************************************** */


  useEffect(() => {
    async function carregarItems() {
      const data = await getProdutos(); // <- espera a resposta da função
      setItems(data)
    }

    carregarItems()
  }, [])

  /********************************************************************************************************************** */
  //Filtra toda a minha lista e retorna o item como a string digitada

  const dadosFiltrados = items.filter((item) => {
    const texto = busca.toLowerCase()

    return item.produto.toLowerCase().includes(texto)
  })

  /************************************************************************************************************************8 */

  return (
    <>
      <div className='flex flex-col gap-3.5 justify-center items-center flex-wrap text-center bg-radial from-gray-400 to-gray-500 rounded-[15px] py-10 px-7 shadow-xl/30 inset-shadow-sm transition delay-150 duration-300 ease-in-out hover:border-1 border-cyan-400 hover:shadow-[0_0_80px_2px_rgba(100,197,223,0.2)]'>
        <h1 className="text-[30px] font-bold text-center">Produtos</h1>

        <input
          type="text"
          placeholder="Buscar..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="px-4 py-2 rounded w-[60%] text-[16px] font-normal shadow bg-gray-400"
        />

        <div className="flex-wrap overflow-y-scroll w-full h-[300px]">
          {(dadosFiltrados) && dadosFiltrados.map((item) => (
            <ul className="w-full flex flex-wrap justify-between items-center px-[20px] py-[12px] bg-gray-300 text-[18px] text-center font-light border-b-1 rounded hover:bg-white" key={item.id}>

              <li className='flex-1/4 flex-wrap'>
                {item.produto}
              </li>
              <li className='flex-1/4 flex-wrap'>
                {item.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </li>
              <li className='flex-1/4 flex-wrap'>
                {item.estoque}
              </li>
              <li className='flex-1/4 flex-wrap'>
                <Link to={`/dashboard/${item.id}`} className="hover:cursor-pointer">Detalhes</Link>
              </li>

            </ul>
          ))}
        </div>

        <div>
          <button onClick={() => setComponente('Cadastrar Produto')} value='Enviar' className='bg-indigo-700 text-white shadow-lg shadow-black/55 rounded-lg py-[0.5rem] px-[0.25rem] w-[20vw] opacity-85 hover:opacity-100 hover:cursor-pointer hover:shadow-cyan-300/70 font-bold text-[1.2rem]'>Cadastrar</button>
        </div>
      </div>
    </>
  )
}

export default ListaProdutos