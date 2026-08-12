# Gamebank
Catálogo de jogos com sistema de avaliações, favoritos e perfil de usuário. 

## Tecnologias usadas
- JavaScript
- HTML
- CSS
- JSON Server
- Chart.js
  
## Funcionalidades
- Autenticação — login e cadastro de usuários
- Catálogo de jogos — listagem com busca e filtros
- Avaliações — usuários podem avaliar jogos (nota de 0 a 10)
- Favoritos — marcação de jogos favoritos
- Perfil do usuário — estatísticas pessoais com gráficos (Chart.js): jogos avaliados, média de avaliação, gênero favorito, jogo favorito e top jogos
- Painel administrativo — cadastro e edição de jogos (acesso restrito a contas com permissão de admin)
  
## Como usar
### Pré-requisitos
- node.js instalado
### Passos
```bash
git clone https://github.com/seu-usuario/gamebank.git
cd gamebank
npm install
npm start
```

## Demonstração
Para testar o projeto sem precisar criar uma conta do zero:
### Administrador (acesso ao cadastro e edição de jogos)
- Email: admin@gamebank.com
- Senha: admin123
### Usuário comum (avaliar jogos, favoritar, ver perfil)
- Email: usuario@gamebank.com
- Senha: usuario123
