import React, { useEffect, useState } from 'react'
import { getProdutos } from '../APIS/axios/produtosAPI'

const DadosLista = () => {
  const [total, setTotal] = useState(0); // armazena a soma
  const [produtos, setProdutos] = useState([]); // se quiser usar os produtos depois

  useEffect(() => {
    const carregarProdutos = async () => {
      try {
        const data = await getProdutos();
        setProdutos(data);

        if (Array.isArray(data)) {
          const soma = data.reduce((soma, item) => soma + parseFloat(item.valor || 0), 0);
          setTotal(soma);
        } else {
          console.error("Dados não são um array:", data);
        }
      } catch (err) {
        console.error("Erro ao buscar produtos:", err);
      }
    };

    carregarProdutos();
  }, []);

  return (
    <form className='flex flex-col gap-5 justify-center items-center flex-wrap py-10 px-6 text-center bg-radial from-gray-400 to-gray-500 rounded-[10px] hover:border-1 border-cyan-400 hover:shadow-[0_0_80px_2px_rgba(100,197,223,0.2)] inset-shadow-sm transition delay-150 duration-300 ease-in-out'>
      <h1 className='text-[1.2rem] font-bold'>Valor</h1>
      <h1 className='flex-wrap font-bold text-[1.5rem] text-black bg-indigo-200 py-[1.5rem] px-[0.5rem] rounded-[0.6rem] shadow-black/70 shadow-md'>Total: R$ {total.toFixed(2)}</h1>

        <button type='submit' className='bg-indigo-700 flex-wrap text-white shadow-lg shadow-black/55 rounded-lg py-[0.5rem] px-[0.25rem] w-[70%] opacity-85 hover:opacity-100 hover:cursor-pointer hover:shadow-cyan-300/70 font-bold text-[1.2rem]'>Carregar</button>
    </form>
  )
}

export default DadosLista
