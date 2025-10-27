import axios from 'axios'

//AXIOS
const api = axios.create({
    baseURL: 'http://localhost:3000/'
});

//FETCH
const url = 'http://localhost:3000/funcionarios'

//GET
export const getFuncionarios = async () => {
    const res = await api.get('/funcionarios')
    const data = await res.data

    // Mapeia os dados para chaves universais
const newData = data.map(f => ({
  id: f.id_funcionarios,
  nome: f.nome_funcionarios,
  cpf: f.cpf_funcionarios,
  contato: f.contato_funcionarios,
  cargo: f.cargo_funcionarios
}))

    //console.log(newData)
    return newData
}

/*
//POST AXIOS
export async function postFuncionarios(object) {
  try {
    console.log(object)
    await api.post('/funcionarios', {object})
    alert('Cadastro enviado com sucesso')
  } catch (error) {
    alert('Erro ao cadastrar!')
  }
}
*/

//POST FETCH
export async function postFuncionarios(object) {

    try {
        const res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(object)
        })
        alert("Cadastro realizado!")
    } catch {
        alert("Erro ao cadastrar!")
    }

}

