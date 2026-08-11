async function carregaJogos() {

  const usuarioLogado = JSON.parse(sessionStorage.getItem('usuarioLogado'))
  const favoritos = usuarioLogado?.favoritos || [];

  const linkPerfil = document.getElementById('link-perfil')
  const linkLogin = document.getElementById('link-login')
  const btnLogout = document.getElementById('btn-logout')

  if (usuarioLogado) {
    if (linkLogin) linkLogin.style.display = 'none'
    if (btnLogout) btnLogout.style.display = 'inline'
  } else {
    if (linkPerfil) linkPerfil.href = 'login.html'
  }


  const linkCrud = document.getElementById('link-crud')
  if (linkCrud) {
    if (usuarioLogado && usuarioLogado.admin) {
      linkCrud.style.display = 'inline'
    } else {
      linkCrud.style.display = 'none'
    }
  }

  if (btnLogout) {
    btnLogout.addEventListener('click', () => {
      sessionStorage.removeItem('usuarioLogado')
      location.href = 'login.html'
    })
  }


  const resposta = await fetch('/jogos')
  const dados = await resposta.json()

  const secCatalogo = document.querySelector("#sec-catalogo")
  const divJogos = document.querySelector("#div-jogos")

  const avaliacoes = usuarioLogado ? usuarioLogado.avaliacoes.map(av => {
    const jogo = dados.find(j => j.id === av.jogoId)
    return jogo ? { id: jogo.id, avaliacao: av.nota ?? av.avaliacao, nome: jogo.nome, genero: jogo.genero, thumbnail: jogo.thumbnail, desenvolvedor: jogo.desenvolvedor } : null
  }).filter(Boolean) : []

  const listaLancamentos = document.getElementById("id-ultimosjogos");
  const listaAvaliacoes = document.getElementById("id-ultimasavaliacoes");
  const divDestaque = document.querySelector("#destaques");
  const maiorID = dados.length


  const banners = {
    2: 'assets/images/bannerminecraft.jpg',
    7: 'assets/images/bannerrdr.jpg',
    11: 'assets/images/bannergtav.png',
    8: 'assets/images/bannergow.png'
  }

  const carouselInner = document.querySelector("#carousel-inner")
  if (carouselInner) {
    const destaques = dados.filter(j => j.destaque)
    carouselInner.innerHTML = `
      <div class="carousel-item active">
        <div style="height:300px; background-color:#1a1a1a; display:flex; flex-direction:column; align-items:center; justify-content:center;">
          <h3 style="color:#c026d3">Bem-vindo ao GameBank</h3>
          <p style="color:white">${maiorID} jogos cadastrados</p>
          <p style="color:white">Clique em um jogo para avaliar</p>
          <a href="catalogo.html" style="color:#c026d3">Explorar catálogo</a>
        </div>
      </div>`

    destaques.forEach(jogo => {
      const banner = banners[jogo.id] || jogo.thumbnail
      carouselInner.innerHTML += `
        <div class="carousel-item">
          <a href="detalhes.html?id=${jogo.id}">
            <div style="position:relative; height:400px; overflow:hidden;">
              <img src="${banner}" style="width:100%; height:100%; object-fit:cover; opacity:0.5;">
              <div style="position:absolute; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.4); display:flex; align-items:center; gap:30px; padding:30px;">
                <img src="${jogo.thumbnail}" style="height:250px; border-radius:10px; flex-shrink:0;">
                <div>
                  <h4 style="color:white; margin:0">${jogo.nome}</h4>
                  <p style="color:#ccc; margin-top:10px">${jogo.descricao}</p>
                </div>
              </div>
            </div>
          </a>
        </div>`
    })
  }

  if (listaLancamentos) {
    const ultimosLancados = [...dados]
      .sort((a, b) => parseInt(b.lancamento) - parseInt(a.lancamento))
      .slice(0, 5);
    listaLancamentos.innerHTML = '';
    ultimosLancados.forEach(jogo => {
      listaLancamentos.innerHTML += `
        <article class="ultimosjogos">   
          <button class="btn-fav" data-id="${jogo.id}">
            ${favoritos.includes(jogo.id) ? "❤️" : "🤍"}
          </button>
          <a href="detalhes.html?id=${jogo.id}">
            <img src="${jogo.thumbnail}" alt="Capa do jogo"> 
          </a>
          <p class="puj" id="nome-jogo">${jogo.nome}</p>                       
          <p class="puj">${jogo.lancamento}</p>     
        </article>`;
    });
  }

  if (listaAvaliacoes) {
    const ultimasAv = [...avaliacoes].reverse().slice(0, 5)

    listaAvaliacoes.innerHTML = ''
    ultimasAv.forEach(jogo => {
      listaAvaliacoes.innerHTML += `
        <article class="ultimasAvaliacoes">
          <button class="btn-fav" data-id="${jogo.id}">
            ${favoritos.includes(jogo.id) ? "❤️" : "🤍"}
          </button>
          <a href="detalhes.html?id=${jogo.id}">
            <img src="${jogo.thumbnail}" alt="Capa do jogo">
          </a>
          <p class="pua">${jogo.nome}</p>
          <p class="pua">Avaliação: <strong>${jogo.avaliacao}/10</strong></p>
        </article>`
    })
  }


  const DetalhesJogo = document.getElementById('detalhes-jogo');
  if (DetalhesJogo) {
    const urlParams = new URLSearchParams(window.location.search);
    const idJogo = urlParams.get('id');

    const jogoSelecionado = dados.find(jogo => jogo.id === idJogo);

    if (jogoSelecionado) {
      if (jogoSelecionado.avaliado) {
        DetalhesJogo.innerHTML = `
        <h2 id="tit-jogo">${jogoSelecionado.nome}</h2>
        <div class="img-container">
          <img src="${jogoSelecionado.thumbnail}" alt="Capa do jogo" id="img-jogo">
        </div>
        <p id="desc-jogo">${jogoSelecionado.descricao}</p>
        <p id="ava-jogo">Avaliação: ${jogoSelecionado.avaliacao}</p>
        <p id="desc-jogo">Desenvolvedor: ${jogoSelecionado.desenvolvedor}</p>
        <p id="desc-jogo">Gênero: ${jogoSelecionado.genero}</p>
        <p id="desc-jogo">Plataformas: ${jogoSelecionado.plataformas}</p>
        <p id="desc-jogo">Ano de lançamento: ${jogoSelecionado.lancamento}</p>
      `;
      } else {
        DetalhesJogo.innerHTML = `
        <h2 id="tit-jogo">${jogoSelecionado.nome}</h2>
        <div class="img-container">
          <img src="${jogoSelecionado.thumbnail}" alt="Capa do jogo" id="img-jogo">
        </div>
        <p id="desc-jogo">${jogoSelecionado.descricao}</p>
        <p id="desc-jogo">Desenvolvedor: ${jogoSelecionado.desenvolvedor}</p>
        <p id="desc-jogo">Gênero: ${jogoSelecionado.genero}</p>
        <p id="desc-jogo">Plataformas: ${jogoSelecionado.plataformas}</p>
        <p id="desc-jogo">Ano de lançamento: ${jogoSelecionado.lancamento}</p>
        <button id="btn-avaliar">Avaliar jogo</button>
        `;
      }


      const btnAvaliar = document.getElementById('btn-avaliar')
      if (btnAvaliar) {
        btnAvaliar.addEventListener('click', async () => {
          if (!usuarioLogado) {
            alert('Faça login para avaliar.')
            location.href = 'login.html'
            return
          }

          const avaliacao = parseFloat(prompt('Digite sua avaliacao (1 a 10):'))
          if (isNaN(avaliacao) || avaliacao < 1 || avaliacao > 10) {
            alert('avaliacao inválida')
            return
          }
          const jaAvaliou = usuarioLogado.avaliacoes.find(av => av.jogoId == jogoSelecionado.id)

          let novasAvaliacoes
          if (jaAvaliou) {
            novasAvaliacoes = usuarioLogado.avaliacoes.map(av =>
              av.jogoId == jogoSelecionado.id ? { ...av, nota: avaliacao } : av
            )
          } else {
            novasAvaliacoes = [...usuarioLogado.avaliacoes, { jogoId: jogoSelecionado.id, nota: avaliacao }]
          }

          await fetch(`/usuarios/${usuarioLogado.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ avaliacoes: novasAvaliacoes })
          })

          usuarioLogado.avaliacoes = novasAvaliacoes
          sessionStorage.setItem('usuarioLogado', JSON.stringify(usuarioLogado))
          alert('Avaliação salva!')
          location.reload()
        })
      }
    }
  }

  const divChart = document.querySelector('#myChart')
  if (divChart) {
    const contagem = {}
    avaliacoes.forEach(jogo => {
      jogo.genero.forEach(g => {
        contagem[g] = (contagem[g] || 0) + 1
      })
    })
    const ctx = divChart.getContext('2d')
    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: Object.keys(contagem),
        datasets: [{ label: 'Gêneros avaliados', data: Object.values(contagem), borderWidth: 1 }]
      },
      options: {
        plugins: {
          legend: { display: false }
        }
      }
    })
  }

  const divChart2 = document.querySelector('#myChart2')
  if (divChart2) {
    const contDev = {}
    avaliacoes.forEach(jogo => {
      contDev[jogo.desenvolvedor] = (contDev[jogo.desenvolvedor] || 0) + 1
    })
    const ctx2 = divChart2.getContext('2d')
    new Chart(ctx2, {
      type: 'pie',
      data: {
        labels: Object.keys(contDev),
        datasets: [{ label: 'Desenvolvedores avaliados', data: Object.values(contDev), borderWidth: 1 }]
      },
      options: {
        plugins: {
          legend: { display: false }
        }
      }
    })
  }

  const divInfo = document.querySelector('#div-info')

  if (divInfo) {
    const totalAvaliacoes = avaliacoes.length
    let avaliacaoMedia
    let jogoFavorito
    let generoFavorito

    if(usuarioLogado){
      const nomeUsuario = JSON.parse(sessionStorage.getItem('usuarioLogado'))?.nome
      const divNome = document.querySelector('#div-nome')
      divNome.innerHTML=''
      divNome.innerHTML=`
      <div id="div-nome">${nomeUsuario}</div>`
    }


    if (totalAvaliacoes === 0) {
      divInfo.innerHTML = '<p>Nenhum jogo avaliado ainda.</p>'
    } else {
      avaliacaoMedia = avaliacoes.reduce((acc, jogo) => acc + jogo.avaliacao, 0) / totalAvaliacoes
      generoFavorito = {}
      avaliacoes.forEach(jogo => {
        jogo.genero.forEach(g => {
          generoFavorito[g] = (generoFavorito[g] || 0) + 1
        })
      })
      jogoFavorito = avaliacoes.reduce((fav, jogo) => jogo.avaliacao > fav.avaliacao ? jogo : fav, avaliacoes[0])
      divInfo.innerHTML = `
      <p>Jogos avaliados: <small>${totalAvaliacoes}</small></p>
      <p>Avaliacao média por jogo: <small>${avaliacaoMedia.toFixed(1)}</small></p>
      <p>Gênero favorito: <small>${Object.keys(generoFavorito).reduce((fav, genero) => generoFavorito[genero] > generoFavorito[fav] ? genero : fav, Object.keys(generoFavorito)[0])}</small></p>
      <p>Jogo favorito: <small>${jogoFavorito.nome}</small></p>
    `
    }

    const divPreferidos = document.querySelector('#div-preferidos')
    if (divPreferidos) {
      const artPreferidos = divPreferidos.querySelectorAll('.card-jogo')
      if (totalAvaliacoes === 0) {
        divPreferidos.innerHTML = '<p id="erro">Avalie jogos para ver o top 4.</p>'
      } else {
        const top4 = avaliacoes.sort((a, b) => b.avaliacao - a.avaliacao).slice(0, 4)
        const sombras = [
          '2px 3px 4px rgba(255, 215, 0, 0.6)',
          '2px 3px 4px rgba(202, 191, 191, 0.6)',
          '2px 3px 4px rgba(205, 127, 50, 0.6)',
          '2px 3px 4px rgba(107, 44, 179, 0.83)'
        ]
        top4.forEach((jogo, i) => {
          artPreferidos[i].innerHTML = `
          <img src="${jogo.thumbnail}" alt="${jogo.nome}">
          <p>${jogo.nome}</p>
          <p>${jogo.avaliacao}/10</p>
        `
          artPreferidos[i].querySelector('img').style.boxShadow = sombras[i]
        })
      }
    }
  }


  function configurarFavoritos() {
    document.querySelectorAll(".btn-fav").forEach(btn => {
      btn.addEventListener("click", async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!usuarioLogado) {
          alert("Faça login para favoritar.");
          location.href = "login.html";
          return;
        }

        const idJogo = btn.dataset.id;
        let favoritos = usuarioLogado.favoritos || [];
        if (favoritos.includes(idJogo)) {
          favoritos = favoritos.filter(id => id !== idJogo);
        } else {
          favoritos.push(idJogo);
        }

        await fetch(`/usuarios/${usuarioLogado.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ favoritos })
        });
        usuarioLogado.favoritos = favoritos;
        sessionStorage.setItem(
          "usuarioLogado",
          JSON.stringify(usuarioLogado)
        );

        document.querySelectorAll(`.btn-fav[data-id="${idJogo}"]`).forEach(botao => {
            botao.textContent = favoritos.includes(idJogo) ? "❤️" : "🤍";
          });
      });
    });
  }


  if (secCatalogo && divJogos) {
    divJogos.innerHTML = '';

    const favoritos = usuarioLogado?.favoritos || [];

    dados.sort((a, b) => {
      const aFav = favoritos.includes(String(a.id))
      const bFav = favoritos.includes(String(b.id))
      if (aFav && !bFav) return -1
      if (!aFav && bFav) return 1
      return 0

    }).forEach(jogo => {
      const card = document.createElement('div');
      card.className = 'card-jogo';

      card.innerHTML = `
        <div class="info-card">
          <button
            class="btn-fav" data-id="${jogo.id}">
            ${favoritos.includes(jogo.id) ? "❤️" : "🤍"}
          </button>

          <a href="detalhes.html?id=${jogo.id}">
            <img src="${jogo.thumbnail}" alt="${jogo.nome}">
          </a>

          <h3>${jogo.nome}</h3>
          <p class="ano">${jogo.lancamento}</p>
          <p class="generos">${jogo.genero.join(', ')}</p>
        </div>
      `;

      divJogos.appendChild(card);
    });

    const barraPesquisa = document.getElementById('barra-pesquisa');

    if (barraPesquisa) {
      barraPesquisa.addEventListener('input', () => {
        const busca = barraPesquisa.value.toLowerCase();

        document.querySelectorAll('.card-jogo').forEach(card => {
          const nome = card.querySelector('h3').textContent.toLowerCase();
          card.style.display = nome.includes(busca) ? 'block' : 'none';
        });
      });
    }
  }


  const secAvaliacoes = document.querySelector('#sec-avaliacoes')
  if(secAvaliacoes){
    const divJogos = document.querySelector('#div-jogos')
    const usuarioLogado = JSON.parse(sessionStorage.getItem('usuarioLogado'))
    const avaliacoesUsuario = usuarioLogado?.avaliacoes || []
    const avaliados = avaliacoesUsuario

      .map(av => {
        const jogo = dados.find(j => j.id == av.jogoId) 
        if (!jogo) return null
        return { ...jogo, avaliacao: av.nota ?? av.avaliacao }
      })
      .filter(Boolean).sort((a, b) => {
        const aFav = usuarioLogado.favoritos.includes(String(a.id))
        const bFav = usuarioLogado.favoritos.includes(String(b.id))
        if (aFav && !bFav) return -1
        if (!aFav && bFav) return 1
        return b.avaliacao - a.avaliacao
      })


    if (avaliados.length === 0){
      divJogos.innerHTML = `
      <h4 id="msg-div-jogos">Nenhum jogo avaliado ainda.</h4>`
    } else{
      divJogos.innerHTML = ''
      avaliados.forEach(jogo => {
        divJogos.innerHTML += `
          <article class="card-jogo">
            <button class="btn-fav" data-id="${jogo.id}">
              ${favoritos.includes(jogo.id) ? "❤️" : "🤍"}
            </button>
            <a href="detalhes.html?id=${jogo.id}">
              <img src="${jogo.thumbnail}" alt="Capa do jogo">
            </a>
            <p class="pua">${jogo.nome}</p>
            <p class="pua">Avaliação: <strong>${jogo.avaliacao}/10</strong></p>
          </article>`;
        })
      }
    }

configurarFavoritos();
}  
carregaJogos(); 