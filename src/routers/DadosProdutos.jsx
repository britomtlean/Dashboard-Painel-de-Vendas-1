import React from 'react'
//bibliotecas
import { useNavigate, useParams } from 'react-router-dom'
//hook para manipular produto através de sua id
import { loadId, updateId, deleteId } from '../controller/useProduts'

/************************************************************************************************************ */

const DadosProdutos = () => {

    const { id } = useParams()
    const Navigate = useNavigate()
    const img = 'http://localhost:3000/imagens/'

    /****************************************************************************************************** */

    //hook que retorna produto
    const { item } = loadId(id)

    /***************************************************************************************************** */
    //verificação para definir rederização

    if (item === null) return <p className='flex items-center justify-center text-[4rem]'>Buscando...</p>

    if (!item) Navigate('/dashboard')

    /**************************************************************************************************** */
    return (
        <section className='flex flex-col gap-4 items-center justify-center text-2xl text-indigo-950 font-light'>
            <div className='absolute top-[3rem]'>
                <h1 className='font-extrabold text-6xl'>Produto</h1>
            </div>
            <div className='flex gap-4 justify-center items-center w-[80dvw]'>
                <div className='w-md'>
                    <p><span className='font-bold'>Nome: </span>{item.produto}</p>
                    <p><span className='font-bold'>Descrição: </span>{item.descricao}</p>
                    <p><span className='font-bold'>Valor: </span>{item.valor}</p>
                    <p><span className='font-bold'>Quantidade: </span>{item.estoque}</p>
                    <div className='flex flex-col gap-3'>
                        <button className='bg-indigo-700 px-2 py-1 text-white rounded-[15px] w-[15dvw]' onClick={() => updateId(item.id)}>Editar</button>
                        <button className='bg-red-700 px-2 py-1 text-white rounded-[15px] w-[15dvw]' onClick={() => deleteId(item.id)}>Deletar</button>
                    </div>
                </div>

                <div className='flex items-center justify-center w-[20vw]'><img src={img + item.imagem} alt="Imagem do produto" />
                </div>
            </div>
        </section>
    )
}

export default DadosProdutos