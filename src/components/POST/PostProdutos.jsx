import React from 'react'
import { useState, useRef } from 'react'
import { postProdutos } from '../../APIS/axios/produtosAPI'
import { ComponenteContext } from '../../context/ComponenteContext';
import { useContext } from 'react';

const PostProdutos = () => {

     const { setComponente } = useContext(ComponenteContext)
    const [produto, setProduto] = useState("")
    const [descricao, setDescricao] = useState("")
    const [valor, setValor] = useState("")
    const [estoque, setEstoque] = useState("")
    const imagemRef = useRef();

    const postHandle = async (e) => {
        e.preventDefault();

        const file = imagemRef.current.files[0]; //selecionar arquivo
        if (!file) {
            alert("Selecione uma imagem.");
            return;
        }

        const formData = new FormData(); //objeto criado para uso de imagens
        formData.append('produto', produto);
        formData.append('descricao', descricao);
        formData.append('valor', valor);
        formData.append('estoque', estoque);
        formData.append('imagem', file); // Enviar imagem através do objeto

        try {
            await postProdutos(formData);
            console.log("Produto cadastrado com sucesso");
            setComponente('Produtos')
        } catch (err) {
            console.error("Erro ao enviar produto:", err);
            alert("Erro ao cadastrar.");
        }
    };

    return (
        <form className='flex flex-col gap-5 justify-center items-center flex-wrap h-[65vh] w-[60vw] py-5 px-7 text-center bg-radial from-gray-400 to-gray-500 rounded-[10px] hover:border-1 border-cyan-400 hover:shadow-[0_0_80px_2px_rgba(100,197,223,0.2)] inset-shadow-sm transition delay-150 duration-300 ease-in-out' onSubmit={postHandle} encType='multipart/form-data'>
            <h1 className='text-[30px] text-black font-bold'>Cadastrar Produto</h1>
            <div className='flex gap-3.5'>
                <input onChange={(e) => { setProduto(e.target.value) }} value={produto} type="text" placeholder='Digite o nome do produto' className='bg-indigo-200 shadow rounded-lg py-[0.5rem] px-[0.25rem] w-[15vw]' required />
                <input onChange={(e) => { setDescricao(e.target.value) }} value={descricao} type="text" placeholder='Detalhes do produto' className='bg-indigo-200 shadow rounded-lg py-[0.5rem] px-[0.25rem] w-[15vw]' required />
            </div>
            <div className='flex gap-3.5'>
                <input onChange={(e) => { setValor(e.target.value) }} value={valor} type="text" placeholder='Valor do produto' className='bg-indigo-200 shadow rounded-lg py-[0.5rem] px-[0.25rem] w-[15vw]' required />
                <input onChange={(e) => { setEstoque(e.target.value) }} value={estoque} type="text" placeholder='Estoque do produto' className='bg-indigo-200 shadow rounded-lg py-[0.5rem] px-[0.25rem] w-[15vw]' required />
            </div>

            <div className="w-[35dvw] max-w-md">
                <label
                    htmlFor="file-upload"
                    className="flex items-center justify-center px-4 py-2 bg-indigo-700 text-white font-semibold rounded-[10px] cursor-pointer shadow-md ">
                    <input type="file" className='flex text-center justify-center items-center' ref={imagemRef} />
                </label>
            </div>
            <div>
                <button type='submit' value='Enviar' className='bg-indigo-700 text-white shadow-lg shadow-black/55 rounded-lg py-[0.5rem] px-[0.25rem] w-[20vw] opacity-85 hover:opacity-100 hover:cursor-pointer hover:shadow-cyan-300/70 font-bold text-[1.2rem]'>Cadastrar</button>
            </div>
        </form>
    )
}

export default PostProdutos