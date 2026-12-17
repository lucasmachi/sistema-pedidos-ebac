//importa o css global do micro
import '../styles/globals.css';

//componente raiz do next
export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
