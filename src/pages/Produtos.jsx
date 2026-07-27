import Header from '../components/Header';
import Footer from '../components/Footer';

function Produtos() {
  return (
    <>
      <Header />
      <main>
        <section className="titulo-descricao">
          <h1 className="titulo-prod">Nossas velas & caixinha surpresa</h1>
          <p className="subtitulo-prod">
            Aqui, você dita as regras do encanto. Monte a sua vela personalizada
            escolhendo cada detalhe abaixo ou assine o nosso clube para receber surpresas mensais.
          </p>

          <img src="/imgs/svg/estrela-verde-produto.svg" alt="" className="estrela1" />
          <img src="/imgs/svg/estrela-amarela-produto.svg" alt="" className="estrela2" />
          <img src="/imgs/svg/estrela-azul-produto.svg" alt="" className="estrela3" />
          <img src="/imgs/svg/estrela-vermelha-produto.svg" alt="" className="estrela4" />
        </section>

        <section className="painel-fotos">
          <picture>
            <source media="(max-width: 768px)" srcSet="/imgs/png/painel-velas-mobile.png" />
            <img src="/imgs/png/painel de velas.png" alt="7 fotos de diversas velas artesanais e personalizadas" className="imagem-painel" />
          </picture>
        </section>

        <section className="sessao-formulario" id="formulario">
          <h2 className="lab">Laboratório Amoy</h2>
          <form className="formulario-personalizacao">

            <div className="topico-form">
              <h3 className="lab2">O Tamanho do Frasco</h3>
              <p className="subtitulo-form">Escolha o tamanho do seu refúgio.</p>
              <label className="opcao-escolha">
                <input type="radio" name="tamanho-vela" value="100g" />Pequeno Amuleto (100g) - Ideal para cantinhos de leitura e cabeceiras.
              </label>
              <label className="opcao-escolha">
                <input type="radio" name="tamanho-vela" value="200g" />Grande Refúgio (200g) - Para preencher salas, quartos e momentos longos.
              </label>
            </div>

            <div className="topico-form">
              <h3 className="lab2">A Alquimia do Aroma</h3>
              <p className="subtitulo-form">Qual caminho sua imaginação quer seguir?</p>
              <label className="opcao-escolha">
                <input type="radio" name="tipo-vela" value="doce" />Doce & Aconchegante (Notas de baunilha, especiarias, abraço quentinho)
              </label>
              <label className="opcao-escolha">
                <input type="radio" name="tipo-vela" value="floral" />Floral & Tropical (Notas de flores frescas, brisa de viagem, leveza)
              </label>
              <label className="opcao-escolha">
                <input type="radio" name="tipo-vela" value="citrico" />Cítrico & Energizante (Notas de frutas tropicais, frescor de manhã, vitalidade)
              </label>
              <label className="opcao-escolha">
                <input type="radio" name="tipo-vela" value="amadeirado" />Amadeirado & Místico (Notas de terra molhada, floresta, introspecção)
              </label>
            </div>

            <div className="topico-form">
              <h3 className="lab2">Os Detalhes Mágicos</h3>
              <p className="subtitulo-form">Como você quer que sua vela se pareça? (Selecione até 2)</p>
              <label className="opcao-escolha">
                <input type="checkbox" name="aparencia" value="flores-ervas" />Flores Secas e Ervas no topo.
              </label>
              <label className="opcao-escolha">
                <input type="checkbox" name="aparencia" value="cristais" />Cristais Energéticos em miniatura.
              </label>
              <label className="opcao-escolha">
                <input type="checkbox" name="aparencia" value="colorido" />Cera com Toque Colorido/Pastel.
              </label>
              <label className="opcao-escolha">
                <input type="checkbox" name="aparencia" value="glitter" />Brilho Mágico (Glitter biodegradável).
              </label>
            </div>

            <div className="topico-form">
              <h3 className="lab2">Nome e Detalhes Finais</h3>
              <p className="subtitulo-form">Seu nome</p>
              <input type="text" placeholder="" className="d-nome" />
              <p className="subtitulo-form">Quer deixar algum recado ou detalhe especial? (Ex: "É para presente!", "Quero uma tag com o nome X")</p>
              <input type="text" placeholder="Adicione aqui" className="d-texto" />
            </div>

            <div className="descricao-envio">
              <p className="descricao-form">Clique no botão abaixo para nos enviar suas escolhas e combinarmos os detalhes finais pelo WhatsApp!</p>
            </div>

            <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" className="botao-wpp-form">FINALIZE NO WHATSAPP</a>
          </form>
        </section>

        <section className="descricao-surpresa2" id="surpresa">
          <div className="post-its">
            <div className="coluna-descricao-clube">
              <h2 className="titulo-laranja">Clube Amoy da Terra</h2>
              <p className="texto-laranja">Um refúgio aromático surpresa direto na sua porta, todo mês.</p>
            </div>
            <div className="coluna-topicos">
              <div className="conteudo-adesivo-verde">
                <h2 className="titulo-verde">O que vem na caixa?</h2>
                <div className="sub-colunas">
                  <div className="coluna1">
                    <p className="texto-verde"><strong>A Vela do Mês</strong></p>
                    <p className="texto-verde"><strong>Cristal Natural</strong></p>
                    <p className="texto-verde"><strong>Colar de Proteção</strong></p>
                  </div>
                  <div className="coluna2">
                    <p className="texto-verde"><strong>Pulseira de Cristais</strong></p>
                    <p className="texto-verde"><strong>Amuleto Botânico</strong></p>
                    <p className="texto-verde"><strong>Chá Artesanal</strong></p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="balao-blob">
            <div className="balao">
              <p className="texto-balao">
                As vagas para o clube abrem em lotes sazonais.
                Deixe seu e-mail para entrar na lista de espera e receber o aviso
                da próxima abertura com exclusividade.
              </p>
            </div>

            <div className="conteudo-blob2">
              <form>
                <div className="blob-visual2">
                  <input type="text" placeholder="Seu nome" required className="campo-input11" />
                  <input type="email" placeholder="Seu melhor email" required className="campo-input22" />
                </div>
                <button type="submit" className="botao-blob2">QUERO MINHA CAIXINHA</button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Produtos;