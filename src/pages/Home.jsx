import Header from '../components/Header';
import Footer from '../components/Footer';

function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero-home">
          <div className="texto-hero">
            <h1 className="titulo-hero">
              Para quem vive com os pés no chão e a cabeça nas nuvens.
            </h1>
            <p className="subtitulo-hero">
              Velas artesanais feitas para iluminar seus momentos de
              pausa e criatividade.
            </p>
            <a href="/produtos" className="botao-hero">ACENDA AQUI ➜</a>
          </div>
          <img
            src="/imgs/svg/velas.svg"
            alt="Velas coloridas e artesanais da Amoy da Terra sobre uma elipse"
            className="velas-hero"
          />
        </section>

        <section className="sobre-nos" id="sobre">
          <div className="coluna-loja">
            <img src="/imgs/png/loja.jpg" alt="Foto da loja física Amoy da Terra" className="foto-loja" />
          </div>

          <div className="coluna-conteudo">
            <h2 className="titulo-sobre">SOBRE NÓS</h2>
            <div className="post-it-amarelo">
              <p className="texto-amarelo">
                A Amoy da Terra nasceu de uma viagem às Filipinas que me devolveu para a minha própria essência.
                Inspiradas pela mistura de aromas tropicais e memórias de infância no Brasil, criamos velas artesanais com um propósito: despertar histórias.<br />
                Através de cores lúdicas e fragrâncias marcantes, cada vela é um lembrete físico para você pausar, respirar e se acolher.
                Feitas à mão, com intenção e amor.<br />
              </p>
            </div>
            <div className="segundo-titulo-seta">
              <h2 className="texto-loja">Crie com as próprias mãos!</h2>
            </div>
          </div>
        </section>

        <section className="produtos" id="produtos">
          <div className="blob-visual-produtos">
            <h2 className="titulo-produtos">PRODUTOS</h2>
            <p className="descricao-produtos">Arraste para o lado para ver mais produtos</p>
            <div className="carrossel-produtos">
              <img src="/imgs/png/Dried flowers Scented Candles.jpg" alt="Velas com flores secas decorando" />
              <img src="/imgs/png/Intentional Candles Handmade.jpg" alt="Velas bem coloridas, com detalhes como olho grego, laranja seca" />
              <img src="/imgs/png/vela com pedra.jpg" alt="Velas com cristais" />
              <img src="/imgs/png/vela com rosto.jpg" alt="Velas com rostos na lua/sol e velas com caveira" />
              <img src="/imgs/png/vela.jpg" alt="Velas mais simples com cristais" />
              <img src="/imgs/png/4 velas.jpg" alt="Velas com cristais coloridas e glitter" />
              <img src="/imgs/png/velas.jpg" alt="Velas mais clean, com poucos detalhes como folhas pequenas, cravos, etc" />
            </div>
          </div>
          <a href="/produtos#formulario" className="botao-carrossel">ENCOMENDE A SUA</a>
        </section>

        <section className="beneficios" id="beneficios">
          <h2 className="titulo-beneficios">BENEFÍCIOS</h2>
          <div className="grade-beneficios">
            <div className="artesanal-amarelo">
              <h3 className="b1">100%<br />artesanal</h3>
              <p className="artesanal">Cada vela é produzida à mão, com atenção a cada detalhe.
                Nenhuma sai igual à outra e é exatamente isso que torna a sua especial.</p>
            </div>
            <div className="cores-azul">
              <h3 className="b2">Cores<br /> personalizáveis</h3>
              <p className="cores">Escolha a combinação de cores que combina com a sua energia.
                Da cera ao pote, tudo é pensado pra refletir quem você é.</p>
            </div>
            <div className="aromas-verde">
              <h3 className="b3">Aromas<br /> exclusivos</h3>
              <p className="aromas">Nossas fragrâncias são inspiradas em flores e especiarias tropicais,
                combinações únicas que você não encontra em nenhuma outra vela.</p>
            </div>
            <div className="edicao-melancia">
              <h3 className="b4">Edição<br /> limitada</h3>
              <p className="edicao">Cada coleção é produzida em quantidade limitada.
                Quando acabar, acabou... porque coisas especiais não deveriam ser comuns.</p>
            </div>
            <div className="surpresa-roxo">
              <h3 className="b5">Caixinha<br /> surpresa</h3>
              <p className="surpresa1">Assine nossa caixinha e receba mensalmente velas
                e itens artesanais selecionados com carinho, direto na sua porta.</p>
            </div>
            <div className="ingredientes-laranja">
              <h3 className="b6">Ingredientes<br /> naturais</h3>
              <p className="ingredientes">Usamos apenas ingredientes de origem natural,
                sem químicos ou artificiais. Bom pra você, bom pro ambiente.</p>
            </div>
          </div>
        </section>

        <section className="avaliacoes" id="avaliacoes">
          <h2 className="titulo-avaliacoes">AVALIAÇÕES</h2>
          <p className="subtitulo-avaliacoes">Veja mais avaliações ao lado ao arrastar ➜</p>
          <div className="carrossel-avaliacoes">
            <div className="card-avaliacao">
              <img src="/imgs/png/semfoto.jpg" alt="Foto de Ana Clara M." className="foto-cliente" />
              <h4 className="cliente">Ana Clara M. ⭐⭐⭐⭐⭐</h4>
              <p className="comentario">"Quando recebi minha vela fiquei sem palavras.
                Escolhi a combinação cosmos — azul com roxo e aroma de baunilha — e ficou exatamente do jeito que eu imaginei.
                Nunca pensei que uma vela pudesse parecer tão minha. Já pedi mais duas!"</p>
            </div>
            <div className="card-avaliacao">
              <img src="/imgs/png/semfoto.jpg" alt="Foto de Beatriz R." className="foto-cliente" />
              <h4 className="cliente">Beatriz R. ⭐⭐⭐⭐⭐</h4>
              <p className="comentario">"Assinei a caixinha surpresa sem saber muito o que esperar e foi a melhor decisão.
                Cada mês chega algo diferente e especial. O cheiro da vela floresta ficou pela casa inteira por semanas.
                Simplesmente incrível."</p>
            </div>
            <div className="card-avaliacao">
              <img src="/imgs/png/chari.jpg" alt="Foto de Mariana T." className="foto-cliente" />
              <h4 className="cliente">Mariana T. ⭐⭐⭐⭐⭐</h4>
              <p className="comentario">"Pedi como presente pra minha namorada e ela amou tanto que agora quer pedir a dela personalizada. A embalagem já é linda por si só, e a vela então... parece um objeto de arte. Vale cada centavo! 🌸"</p>
            </div>
            <div className="card-avaliacao">
              <img src="/imgs/png/semfoto.jpg" alt="Foto de Juju T." className="foto-cliente" />
              <h4 className="cliente">Juju M. ⭐⭐⭐⭐⭐</h4>
              <p className="comentario">"Comprei a vela floresta pra colocar no meu escritório em casa e foi a melhor decisão. O aroma de cedro com musgo deixa o ambiente mais concentrado e aconchegante ao mesmo tempo. Parece bobagem mas faz diferença no dia a dia. Já é o terceiro pote que peço."</p>
            </div>
            <div className="card-avaliacao">
              <img src="/imgs/png/Fuma.jpg" alt="Foto de Huma A." className="foto-cliente" />
              <h4 className="cliente">Huma A. ⭐⭐⭐⭐⭐</h4>
              <p className="comentario">"Recebi a caixinha surpresa de presente e foi uma das melhores coisas que já ganhei. Não sou muito de velas mas essa mudou minha visão. A qualidade é impressionante pra algo feito à mão, e o cuidado na embalagem mostra que cada detalhe importa."</p>
            </div>
            <div className="card-avaliacao">
              <img src="/imgs/png/semfoto.jpg" alt="Foto de Nicholas M." className="foto-cliente" />
              <h4 className="cliente">Nicholas M. ⭐⭐⭐⭐⭐</h4>
              <p className="comentario">"Comprei pra presentear meu namorado mas acabei escolhendo uma pra mim também. Pedi a combinação cosmos e o aroma de baunilha com musk deixou meu apartamento completamente diferente."</p>
            </div>
          </div>
        </section>

        <section className="surpresa" id="surpresa">
          <h2 className="titulo-surpresa">ASSINE SUA CAIXINHA!!</h2>
          <div className="conteudo-blob1">
            <p className="descricao-surpresa1">Receba velas e itens artesanais exclusivos todo mês, direto na sua porta.</p>
            <form>
              <div className="blob-visual">
                <input type="text" placeholder="Seu nome" required className="campo-input1" />
                <input type="email" placeholder="Seu melhor email" required className="campo-input2" />
              </div>
              <button type="submit" className="botao-blob1">QUERO MINHA CAIXINHA</button>
            </form>
          </div>
          <div className="saiba-mais">
            <a href="/produtos#descricao-caixa" className="link-saiba">Quer saber mais antes? Clique aqui →</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Home;