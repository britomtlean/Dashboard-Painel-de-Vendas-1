//hook para manipulação do produto através do id

import { useEffect, useState } from "react";
import { getProdutos, putProdutos, deleteProdutos } from "../APIS/axios/produtosAPI"

//carregar produto através do id
export const loadId = (id) => {
    
    const [item, setItem] = useState(null)
    useEffect(() => {
        const carregar = async () => {
            try {
                const data = await getProdutos()
                const produto = data.find((array) => {
                    if (array.id == id) {
                        return array
                    } else {
                        return null
                    }
                })
                console.log('produto: ', produto)
                setItem(produto)
            } catch (err) {
                alert('produto não encontrado', err)
            }
        }
        carregar()
    }, [])
    return { item }
}

//atualizar produto através do id
export const updateId = async (id) => {
    const object = {
        produto: prompt("Digite o novo nome do produto:"),
        descricao: prompt("Digite a descrição:"),
        valor: prompt("Digite o novo valor"),
        estoque: prompt("Digite a quantide"),
    }
    const confirm = prompt("Digite 'CONFIRMO' para atualizar o cadastro")
    if (confirm == "CONFIRMO") {
        await putProdutos(object, id)
        alert('Produto atualizado')
    } else {
        alert('você cancelou a operação')
    }
}

//deletar produto através do id
export const deleteId = async (id) => {
    const confirm = prompt("Digite 'CONFIRMO' para excluir o cadastro")
    if (confirm == "CONFIRMO") {
        await deleteProdutos(id)
        alert('Cadastro excluido')
    } else {
        alert('você cancelou a operação')
    }
}