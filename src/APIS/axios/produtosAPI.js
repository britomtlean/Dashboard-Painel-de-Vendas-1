import axios from 'axios'

//AXIOS
const api = axios.create({
    baseURL: 'http://localhost:3000/'
});

//FETCH
const url = 'http://localhost:3000/produtos/'

/************************************************************************************ */
//GET
export const getProdutos = async () => {
    const res = await api.get('/produtos')
    const data = await res.data

    // Mapeia os dados para chaves universais
    const newData = data.map(f => ({
        id: f.id_produtos,
        produto: f.produto_produtos,
        descricao: f.descricao_produtos,
        valor: f.valor_produtos,
        estoque: f.estoque_produtos,
        imagem: f.imagem_produtos
    }))

    //console.log(newData)
    return newData
}

/********************************************************************************* */
//POST FETCH
export async function postProdutos(object) {

    try {
        const res = await fetch(url, {
            method: "POST",
            body: object
        })
        alert(res.json.message)
    } catch (err) {
        alert("Erro ao cadastrar!", err)
    }

}
/************************************************************************** */
//atualizar
export const putProdutos = async (object, id) => {
    try {
        const putUrl = url + id
        console.log(putUrl)
        console.log(object)
        const update = await fetch(putUrl, {
            method: 'PUT', //Especificando o Método HTTP utilizado na requisição
            headers: {
                "Content-Type": "application/json" //especificando ao servidor o tipo de objeto enviado no body
            },
            body: JSON.stringify(object) //convertando objeto para JSON
        })
        //console.log('item atualizado: '+update+'id do produto: '+id)
    } catch (err) {
        console.log(err)
    }

}

/************************************************************* */
//apagar
export const deleteProdutos = async (id) => {
    try{
        const deleteUrl = url+id

        await fetch(deleteUrl, {
            method: 'DELETE',
            headers: {'Content-Type': 'application/json'},
        })
    }catch (err){
        console.log(err)
        alert('erro')
    }
}