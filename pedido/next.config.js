//importa o plugin do module federation para next
const NextFederationPlugin = require('@module-federation/nextjs-mf');

//porta onde este micro roda
const PORTA = 3002;

//configuração do next
module.exports = {
  //permite que o container carregue os arquivos deste micro
  async headers() {
    return [
      {
        source: '/_next/static/:path*',
        headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }],
      },
    ];
  },

  //configuração do webpack
  webpack(config, options) {
    //plugin do module federation
    config.plugins.push(
      new NextFederationPlugin({
        //nome do micro, usado pelo container
        name: 'pedido',
        //arquivo que o container vai carregar
        filename: 'static/chunks/remoteEntry.js',
        //componentes que este micro expõe
        exposes: {
          './Pedido': './components/Pedido.js',
        },
        //este micro não consome nenhum outro
        remotes: {},
        //react, react-dom e módulos do next são compartilhados automaticamente pelo plugin
        shared: {},
      })
    );
    return config;
  },
};
