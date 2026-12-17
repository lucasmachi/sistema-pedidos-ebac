//importa react, lazy, suspense e hooks
import React, { Suspense, useEffect, useState } from 'react';

//carrega o micro cardápio sob demanda
const Cardapio = React.lazy(() => import('cardapio/Cardapio'));

//carrega o micro pedido sob demanda
const Pedido = React.lazy(() => import('pedido/Pedido'));

//página principal do container
export default function Home() {
  //indica se a página já está no navegador
  const [noNavegador, setNoNavegador] = useState(false);

  //os micros só são carregados no navegador
  useEffect(() => {
    setNoNavegador(true);
  }, []);

  return (
    //estrutura da página
    <div>
      {/*cabeçalho*/}
      <header className="cabecalho">
        <h1>Sistema de pedidos</h1>
      </header>

      {/*área dos micros*/}
      <main className="conteudo">
        {/*micro cardápio*/}
        <div>
          {noNavegador && (
            <Suspense fallback={<p className="carregando">Carregando cardápio...</p>}>
              <Cardapio />
            </Suspense>
          )}
        </div>

        {/*micro pedido*/}
        <div>
          {noNavegador && (
            <Suspense fallback={<p className="carregando">Carregando pedido...</p>}>
              <Pedido />
            </Suspense>
          )}
        </div>
      </main>
    </div>
  );
}
