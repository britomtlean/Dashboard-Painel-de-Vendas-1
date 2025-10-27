import axios from "axios";

const api = axios.create({
  baseURL: 'http://localhost:3000/'
});

//POST
export const conect = async () => {
  try {
    const res = await api.post('/private/usuarios/',
      {
        cpf: localStorage.getItem("login") // ← isso vai no body
      },
      {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      }
    );

    console.log('CPF retornado: ', res.data.cpf)
    return res.data
  }catch (er) {
    alert('Erro ao conectar ao servidor!',err)
  }

}