//importa o plugin do module federation para next
const NextFederationPlugin = require('@module-federation/nextjs-mf');

//endereços dos micros, podem ser trocados por variáveis de ambiente
const URL_CARDAPIO = process.env.URL_CARDAPIO || 'http://localhost:3001';
const URL_PEDIDO = process.env.URL_PEDIDO || 'http://localhost:3002';

//configuração do next
module.exports = {
  //configuração do webpack
  webpack(config, options) {
    //define a pasta do remoteEntry conforme o lado (servidor ou navegador)
    const pasta = options.isServer ? 'ssr' : 'chunks';

    //plugin do module federation
    config.plugins.push(
      new NextFederationPlugin({
        //nome do container
        name: 'container',
        //arquivo de entrada do container
        filename: 'static/chunks/remoteEntry.js',
        //micros que o container consome
        remotes: {
          cardapio: `cardapio@${URL_CARDAPIO}/_next/static/${pasta}/remoteEntry.js`,
          pedido: `pedido@${URL_PEDIDO}/_next/static/${pasta}/remoteEntry.js`,
        },
        //container não expõe nada
        exposes: {},
        //react, react-dom e módulos do next são compartilhados automaticamente pelo plugin
        shared: {},
      })
    );
    return config;
  },
};
