import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="rodape">
      <div className="rodape-container">
        <div className="frame-logo">
          <img className="logo-rodape" src="/imgs/svg/logo-rodape.svg" alt="Logo Amoy da Terra" />
          <p className="direitos">© 2026 Amoy da Terra. Todos os direitos reservados.</p>
        </div>

        <div className="frame-links">
          <h4 className="titulo-rodape">Links</h4>
          <nav className="coluna c2">
            <Link to="/">Home</Link>
            <Link to="/#sobre">Sobre</Link>
            <Link to="/produtos">Produtos</Link>
          </nav>
          <nav className="coluna c2">
            <Link to="/#beneficios">Beneficios</Link>
            <Link to="/#avaliacoes">Avaliações</Link>
            <Link to="/produtos#surpresa">Surpresa</Link>
          </nav>
        </div>

        <div className="frame-contato-redes-end">
          <div className="sub-redes">
            <h4 className="titulo-rodape">Contato & Redes</h4>
            <a href="#" target="_blank" rel="noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noreferrer">TikTok</a>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
          <div className="sub-end">
            <h4 className="titulo-rodape">Visite nosso espaço</h4>
            <p>Rua das velas, 123 — Centro<br />Terça a sábado, 10h às 19h</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;