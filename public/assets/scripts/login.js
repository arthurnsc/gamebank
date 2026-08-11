const btnLogin = document.querySelector("#btn-log")
const btnCadastro = document.querySelector("#btn-cad")

if (btnLogin){
    btnLogin.addEventListener('click', async () => {
    const email = document.getElementById('email').value
    const senha = document.getElementById('senha').value

    const res = await fetch(`/usuarios?email=${email}`) 
    const usuarios = await res.json()
    const user = usuarios.find(u => u.senha === senha) 

    if (user) {
        sessionStorage.setItem('usuarioLogado', JSON.stringify(user))
        location.href = 'index.html'
    } else {
        alert('Email ou senha incorretos')
    }
    })
}


if (btnCadastro){
    btnCadastro.addEventListener('click', async () => {
      const nome = document.getElementById('nome').value
      const email = document.getElementById('email').value
      const senha = document.getElementById('senha').value
      const confSenha = document.getElementById('conf-senha').value

      if(senha === confSenha){
        const resVerifica = await fetch(`/usuarios?email=${email}`)
        const existentes = await resVerifica.json()
      
        if (existentes.length > 0) {
          alert('Email já existente')
          return
        }
      
        await fetch('/usuarios', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nome,
            email,
            senha,
            admin: false,
            favoritos: [],
            avaliacoes: []
          })
        })
      
        alert('Conta criada')
        location.href = 'login.html'
      } else {
        alert('As senhas devem ser iguais')
      }
    })
}
    