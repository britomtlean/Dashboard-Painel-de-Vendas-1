const url = 'http://localhost:3000/cadastros'

export const postCadastrar = async (object) => {
    try {
        const newUser = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(object)
        })
        alert('Cadastro realizado!')
        return true
    }catch (err){
        alert("Erro ao cadastrar!")
        return false
    }


}