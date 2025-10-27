//hooks
import { useState, useEffect, useContext } from 'react';

//bibliotecas
import { Outlet } from 'react-router-dom';

//Service
import { conect } from '../APIS/axios/conect';

//rotas e componentes
import ErrorPage from './ErrorPage';
import DadosLista from '../components/DadosLista';
import Graficos from '../components/Graficos'
//GET
import ListaProdutos from '../components/GET/ListaProdutos';
import ListaFuncionarios from '../components/GET/ListaFuncionarios';
//POST
import PostProdutos from '../components/POST/PostProdutos'
import PostFuncionarios from '../components/POST/PostFuncionarios'
//Context
import { ComponenteContext } from '../context/ComponenteContext';




/************************************************************************************************************************ */
//variáveis do componente

const Dashboard = () => {        // Controla o componente renderizado
  const [data, setData] = useState(null);        // Dados do usuário autenticado
  const [loading, setLoading] = useState(true);  // Controle de carregamento
  const [error, setError] = useState(false);  // Indica erro ao buscar dados
  const { componente, setComponente } = useContext(ComponenteContext)

  const user = {
    name: 'Hedy Lamarr',
    imageUrl: 'https://www.botafogo.com.br/_next/image?url=%2Fimages%2FBFR-logo.png&w=64&q=75',
    imageSize: 90,
  }

  /********************************************************************************************************************** */
  // Função que retorna o componente a partir de um valor 

  const renderComponente = () => {
    switch (componente) {
      case 'produtos':
        return <ListaProdutos />;
      case 'funcionarios':
        return <ListaFuncionarios />;
      case 'comandas':
        return <div>Comandas (em construção)</div>; // substitua pelo componente real depois
      default:
        return <ListaProdutos />;
    }
  };

  /************************************************************************************************************8888 */

  useEffect(() => {
    const carregarItem = async () => {
      try {
        const result = await conect();
        setData(result);
        setError(false);
      } catch (err) {
        console.error('Erro ao carregar dados do usuário:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    carregarItem();
  }, []);

  /**************************************************************************************************************8 */
  //Rederização

  // 1. Mostra estado de loading enquanto não carregar o useEffect
  if (loading) {
    return (
      <div className='h-dvh w-dvw flex items-center justify-center font-bold text-[2rem]'>
        <h1>Buscando servidor...</h1>
      </div>
    );
  }

  // 2. Mostrar página de erro caso dados inválidos
  if (error || !data || !data.cpf) {
    return <ErrorPage />;
  }

  // 3. caso não haja erro e data receber um valor carrega o dashboard

  return ((data && error === false) &&
    <>
      <header className='relative flex justify-between items-center gap-15 w-full h-[10dvh] px-[10%] text-[1.2rem] font-semibold bg-gradient-to-b from-gray-700 to-gray-900 border-b-4 shadow-2xs border-gray-400/50'>
        <img src={user.imageUrl} alt="" className=''/>

        <ul className='flex gap-15'>
        <a className='cursor-pointer text-white hover:text-indigo-500' onClick={() => setComponente('home')}>Delivery</a>
        <a className='cursor-pointer text-white hover:text-indigo-500' onClick={() => setComponente('produtos')}>Produtos</a>
        <a className='cursor-pointer text-white hover:text-indigo-500' onClick={() => setComponente('funcionarios')}>Funcionários</a>
        <a className='cursor-pointer text-white hover:text-indigo-500' onClick={() => setComponente('comandas')}>Clientes</a>
        </ul>

        {/* Exibe login do usuário */}
        <div className='flex flex-col items-center justify-center h-16 w-40 p-1.5 text-[1rem] text-white text-center rounded-[15px] hover:cursor-pointer border-1 border-indigo-500 shadow-2xs hover:shadow-[0_0_80px_2px_rgba(100,197,223,0.2)]'>
          <h2>Login:</h2>
          <pre>{data?.cpf}</pre>
        </div>


      </header>


      <section className=''>

        {/*
          (componente === 'home') ? <div className='absolute top-[2.4rem] '> <Graficos /> </div>
            : (componente === 'Cadastrar Produto') ? <PostProdutos />
              : (componente === 'Cadastrar Funcionario') ? <PostFuncionarios />
                :
                <>

                  <div className='absolute left-[20%] top-2.5 w-1/6'>
                    <DadosLista />
                  </div>

                  <div className='absolute right-0 top-2.5 h-[40vh] w-[48vw]'>
                    {renderComponente()}
                  </div>

                  <div className='absolute left-[0%] bottom-[34dvh] w-2/8 flex flex-wrap'> <Graficos /> </div>

                </>
        */}
      </section>
    </>
  );
};

export default Dashboard