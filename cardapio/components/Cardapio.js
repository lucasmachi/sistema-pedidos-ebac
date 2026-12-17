//lista estática de pratos
const pratos = [
  { id: 1, nome: 'Feijoada', descricao: 'Feijão preto com carnes, arroz e couve', preco: 32 },
  { id: 2, nome: 'Strogonoff', descricao: 'Frango ao molho cremoso com arroz e batata palha', preco: 28 },
  { id: 3, nome: 'Lasanha', descricao: 'Lasanha de carne com queijo e molho de tomate', preco: 30 },
  { id: 4, nome: 'Salada Caesar', descricao: 'Alface, frango grelhado, croutons e molho caesar', preco: 22 },
  { id: 5, nome: 'Pizza Margherita', descricao: 'Molho de tomate, mussarela e manjericão', preco: 35 },
  { id: 6, nome: 'Brigadeiro', descricao: 'Doce de chocolate com granulado', preco: 6 },
];

//nome do evento global que o micro pedido escuta
const EVENTO_ADICIONAR = 'pedido:adicionar';

//estilos do componente
const estilos = {
  //título da seção
  titulo: { color: '#5b21b6', marginTop: 0 },
  //grade responsiva dos pratos
  grade: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '12px',
  },
  //cartão de cada prato
  cartao: {
    background: '#ffffff',
    border: '2px solid #5b21b6',
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  //nome do prato
  nome: { margin: '0 0 4px 0', color: '#5b21b6' },
  //descrição do prato
  descricao: { margin: '0 0 8px 0', color: '#333333' },
  //preço do prato
  preco: { margin: '0 0 8px 0', fontWeight: 'bold' },
  //botão de adicionar
  botao: {
    background: '#f97316',
    color: '#ffffff',
    border: 'none',
    padding: '10px',
    fontSize: '16px',
    cursor: 'pointer',
  },
};

//componente do cardápio
export default function Cardapio() {
  //função adicionarAoPedido
  function adicionarAoPedido(prato) {
    //dispara o evento global com o prato escolhido
    window.dispatchEvent(new CustomEvent(EVENTO_ADICIONAR, { detail: prato }));
  }

  return (
    //seção do cardápio
    <section>
      {/*título*/}
      <h2 style={estilos.titulo}>Cardápio</h2>

      {/*grade com os pratos*/}
      <div style={estilos.grade}>
        {/*percorre a lista de pratos*/}
        {pratos.map((prato) => (
          <div key={prato.id} style={estilos.cartao}>
            {/*dados do prato*/}
            <div>
              <h3 style={estilos.nome}>{prato.nome}</h3>
              <p style={estilos.descricao}>{prato.descricao}</p>
              <p style={estilos.preco}>R$ {prato.preco.toFixed(2)}</p>
            </div>

            {/*botão que dispara o evento*/}
            <button style={estilos.botao} onClick={() => adicionarAoPedido(prato)}>
              Adicionar ao pedido
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
