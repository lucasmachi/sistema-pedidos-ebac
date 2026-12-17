//importa o css global do container
import '../styles/globals.css';

//componente raiz do next
export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
