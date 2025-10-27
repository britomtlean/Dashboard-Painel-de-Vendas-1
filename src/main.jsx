import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { createBrowserRouter, RouterProvider, Router } from 'react-router-dom'
import ErrorPage from './routers/ErrorPage.jsx'
import Home from './routers/Home.jsx'
import Login from './routers/Login.jsx'
import Cadastro from './routers/Cadastro.jsx'
import Dashboard from './routers/Dashboard.jsx'
import DadosProdutos from './routers/DadosProdutos.jsx'
import { ComponenteContextProvider } from './context/ComponenteContext.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    errorElement: <ErrorPage />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/cadastro',
    element: <Cadastro />
  },
  {
    path: '/dashboard',
    element: <Dashboard />
  },
  {
    path: '/dashboard/:id',
    element: <DadosProdutos />, // rota para cada produto
  }


])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ComponenteContextProvider>
      <RouterProvider router={router} />
    </ComponenteContextProvider>
  </StrictMode>
)
