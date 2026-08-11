async function carregaCrud() {
  const usuarioLogado = JSON.parse(sessionStorage.getItem('usuarioLogado'))
  if (!usuarioLogado || !usuarioLogado.admin) {
    location.href = 'index.html'
    return
  }

  const res = await fetch('/jogos')
  const dados = await res.json()

  const secTabela = document.getElementById('sec-tabela')
  const tabela = document.createElement('table')
  tabela.id = 'tabela-jogos'
  tabela.innerHTML = `
    <tr>
      <th>Nome</th>
      <th>Desenvolvedor</th>
      <th>Gênero</th>
      <th>Lançamento</th>
      <th>Ações</th>
    </tr>`

  dados.forEach(jogo => {
    tabela.innerHTML += `
      <tr>
        <td>${jogo.nome}</td>
        <td>${jogo.desenvolvedor}</td>
        <td>${jogo.genero.join(', ')}</td>
        <td>${jogo.lancamento}</td>
        <td>
          <button onclick="excluirJogo('${jogo.id}')">🗑️ Excluir</button>
        </td>
      </tr>`
  })

  secTabela.appendChild(tabela)

  document.getElementById('btn-cadastrar-jogo').addEventListener('click', async () => {
    const nome = document.getElementById('input-nome').value.trim()
    const dev = document.getElementById('input-dev').value.trim()
    const generoRaw = document.getElementById('input-generos').value.trim()
    const plataformas = document.getElementById('input-plataformas').value.trim()
    const descricao = document.getElementById('input-descricao').value.trim()
    const lancamento = document.getElementById('input-lancamento').value.trim()
    const thumbnail = document.getElementById('input-thumbnail').value.trim()
    const msgErro = document.getElementById('msg-erro')
    const msgOk = document.getElementById('msg-ok')

    msgErro.style.display = 'none'
    msgOk.style.display = 'none'

    if (!nome || !dev || !generoRaw || !plataformas || !descricao || !lancamento) {
      msgErro.textContent = 'Preencha todos os campos obrigatórios.'
      msgErro.style.display = 'block'
      return
    }

    const generos = generoRaw.split(',').map(g => g.trim()).slice(0, 2)

    await fetch('/jogos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome,
        desenvolvedor: dev,
        genero: generos,
        plataformas,
        descricao,
        lancamento,
        thumbnail: thumbnail || '',
        avaliado: false,
        destaque: false
      })
    })

    msgOk.textContent = 'Jogo cadastrado com sucesso!'
    msgOk.style.display = 'block'
    document.querySelectorAll('input').forEach(i => i.value = '')
    location.reload()
  })
}

async function excluirJogo(id) {
  if (!confirm('Tem certeza que quer excluir?')) return
  await fetch(`/jogos/${id}`, { method: 'DELETE' })
  location.reload()
}

carregaCrud()