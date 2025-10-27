import { useNavigate } from 'react-router-dom'
const url = 'http://localhost:3000/login'

export const postLogin = async (object) => {

    //const navigate = useNavigate()
    try {

        //const navigate = useNavigate();
        const data = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(object)
        })

        if (!data.ok) {
            const errorData = await data.json()
            throw new Error(errorData.message || "Erro no login")
        }

        const token = await data.json()  // <- Aqui está o token
        //console.log("Token recebido:", token)

        // Armazene o token para uso futuro
        localStorage.setItem("token", token)
        //console.log(object.cpf)
        localStorage.setItem("login", object.cpf)

        //alert('Login Realizado')

        return true

        //navigate('/painel')
    } catch (err) {
        alert("CPF ou senha inválida!")
        return false
    }

    //(token) && navigate('/painel')

}