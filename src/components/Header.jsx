import { useState } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const toggleMenu = () => {
    const novoEstado = !menuAberto;
    setMenuAberto(novoEstado);
    document.body.classList.toggle('menu-aberto', novoEstado);
  };

  const fecharMenu = () => {
    setMenuAberto(false);
    document.body.classList.remove('menu-aberto');
  };

  return (
    <header>
      <img className="logotipo" src="/imgs/svg/logo.svg" alt="Logotipo da Amoy da Terra" />

      <nav className={`navbar ${menuAberto ? 'ativo' : ''}`} id="navbar">
        <ul>
            <li><Link to="/" onClick={fecharMenu}>HOME</Link></li>
            <li><Link to="/#sobre" onClick={fecharMenu}>SOBRE</Link></li>
            <li><Link to="/produtos" onClick={fecharMenu}>PRODUTOS</Link></li>
            <li><Link to="/#beneficios" onClick={fecharMenu}>BENEFÍCIOS</Link></li>
            <li><Link to="/#avaliacoes" onClick={fecharMenu}>AVALIAÇÕES</Link></li>
            <li><Link to="/produtos#surpresa" onClick={fecharMenu}>SURPRESA</Link></li>
            <li>
                <Link to="/produtos#formulario" className="botao-nav" onClick={fecharMenu}>
                PERSONALIZE JÁ
                </Link>
             </li>
        </ul>
      </nav>

      <button className="menu-hamburguer" onClick={toggleMenu} aria-label="Abrir Menu">
        <span className="icone-menu">{menuAberto ? '✕' : '☰'}</span>
      </button>
    </header>
  );
}

export default Header;