//importa os hooks do react
import { useState, useEffect } from 'react';

//nome do evento global disparado pelo micro cardápio
const EVENTO_ADICIONAR = 'pedido:adicionar';

//estilos do componente
const estilos = {
  //caixa do pedido
  caixa: { background: '#ffffff', border: '2px solid #f97316', padding: '12px' },
  //título da seção
  titulo: { color: '#5b21b6', marginTop: 0 },
  //mensagem de pedido vazio
  vazio: { color: '#333333' },
  //lista de itens
  lista: { listStyle: 'none', padding: 0, margin: 0 },
  //linha de cada item
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 0',
    borderBottom: '1px solid #5b21b6',
  },
  //botão de remover item
  botaoRemover: {
    background: '#5b21b6',
    color: '#ffffff',
    border: 'none',
    padding: '6px 10px',
    cursor: 'pointer',
  },
  //linha do total
  total: { fontWeight: 'bold', marginTop: '12px', color: '#5b21b6' },
  //botão de limpar pedido
  botaoLimpar: {
    background: '#f97316',
    color: '#ffffff',
    border: 'none',
    padding: '10px',
    fontSize: '16px',
    cursor: 'pointer',
    width: '100%',
  },
};

//componente do pedido
export default function Pedido() {
  //itens adicionados ao pedido
  const [itens, setItens] = useState([]);

  //escuta o evento global disparado pelo cardápio
  useEffect(() => {
    //função aoReceberPrato
    function aoReceberPrato(evento) {
      //cria um id único para permitir o mesmo prato mais de uma vez
      const novoItem = { ...evento.detail, idItem: Date.now() + Math.random() };
      setItens((atuais) => [...atuais, novoItem]);
    }

    //registra o listener
    window.addEventListener(EVENTO_ADICIONAR, aoReceberPrato);

    //remove o listener ao desmontar
    return () => window.removeEventListener(EVENTO_ADICIONAR, aoReceberPrato);
  }, []);

  //função removerItem
  function removerItem(idItem) {
    setItens((atuais) => atuais.filter((item) => item.idItem !== idItem));
  }

  //total do pedido
  const total = itens.reduce((soma, item) => soma + item.preco, 0);

  return (
    //caixa do pedido
    <section style={estilos.caixa}>
      {/*título*/}
      <h2 style={estilos.titulo}>Seu pedido</h2>

      {/*mostra mensagem se não houver itens*/}
      {itens.length === 0 ? (
        <p style={estilos.vazio}>Nenhum item adicionado.</p>
      ) : (
        <>
          {/*lista de itens*/}
          <ul style={estilos.lista}>
            {itens.map((item) => (
              <li key={item.idItem} style={estilos.item}>
                <span>
                  {item.nome} - R$ {item.preco.toFixed(2)}
                </span>
                {/*botão de remover*/}
                <button style={estilos.botaoRemover} onClick={() => removerItem(item.idItem)}>
                  Remover
                </button>
              </li>
            ))}
          </ul>

          {/*total do pedido*/}
          <p style={estilos.total}>Total: R$ {total.toFixed(2)}</p>

          {/*botão que limpa o pedido*/}
          <button style={estilos.botaoLimpar} onClick={() => setItens([])}>
            Limpar pedido
          </button>
        </>
      )}
    </section>
  );
}
