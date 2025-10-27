import { useState } from 'react'
import { useEffect } from 'react'
import { axiosComandas } from '../APIS/axios/axiosComandas'

const ListaComandas = () => {

  const [items, setItems] = useState([])

  useEffect(() => {

    async function carregarItems() {
      const data = await axiosComandas(); // <- espera a resposta da função
      setItems(data)
    }
    carregarItems()
  }, [])


  return (
    <>
     ''
    </>
  )
}

export default ListaComandas