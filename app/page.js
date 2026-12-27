import ContentCount from './components/content-count';
import ConfettiOverlay from './components/confetti-overlay';

export default function Home() {
  return (
    <main className="page">
      <ConfettiOverlay />
      <section className="announcement" aria-labelledby="page-title">
        <p className="eyebrow">Uma nova fase está chegando</p>
        <h1 id="page-title">Página inicial quebrada</h1>
        <p className="message">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na internet para quem
          trabalha com tecnologia e precisa consumir conteúdos com valor concreto.
        </p>
        <ContentCount />
        <a
          className="official-link"
          href="https://www.tabnews.com.br/"
          target="_blank"
          rel="noreferrer"
        >
          Acesse o TabNews oficial <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
}
