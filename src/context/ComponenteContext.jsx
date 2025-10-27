import { createContext, useState } from "react";

//contexto
export const ComponenteContext = createContext()

//configurações
export const ComponenteContextProvider = ({ children }) => {
  //variável globl
  const [componente, setComponente] = useState(1);


  return (
    <ComponenteContext.Provider value={{ componente, setComponente }}>
      {children}
    </ComponenteContext.Provider>
  );
};


/********************************************************************** */
/*
import { createContext, useState } from 'react'

//criação do context 
export const TesteContext = createContext()

//configurações
export const TesteContextProvider = ({ children }) => {
    //variável global
    const [cont, setCont] = useState(1)

    return (
        <TesteContext.Provider value = {{ cont, setCont }}>
        {children}
        </TesteContext.Provider>

    )
}
    */