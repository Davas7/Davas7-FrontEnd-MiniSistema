// Função para realizar o login do usuário
function realizarLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const senha = document.getElementById('loginPassword').value.trim();
    const mensagemErro = document.getElementById('mensagemErro');

    // Limpa qualquer mensagem de erro anterior
    mensagemErro.style.display = 'none';
    mensagemErro.textContent = '';

    // Validações
    if (!email) {
        mensagemErro.textContent = 'Por favor, preencha o campo de e-mail.';
        mensagemErro.style.display = 'block';
        return;
    }

    // Verifica se o e-mail é válido
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        mensagemErro.textContent = 'Por favor, insira um e-mail válido.';
        mensagemErro.style.display = 'block';
        return;
    }

    if (!senha) {
        mensagemErro.textContent = 'Por favor, preencha o campo de senha.';
        mensagemErro.style.display = 'block';
        return;
    }

    // Autenticação
    const storedUser = JSON.parse(localStorage.getItem(email));
    if (storedUser && storedUser.password === senha) {
        alert('Login realizado com sucesso!');
        localStorage.setItem('currentUser', JSON.stringify(storedUser));
        window.location.href = 'index.html';
    } else {
        mensagemErro.textContent = 'E-mail ou senha inválidos.';
        mensagemErro.style.display = 'block';
    }
}

// Função para incluir um novo cadastro
function incluirCadastro() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();
    const nome = document.getElementById('nome').value.trim();
    const cpf = document.getElementById('cpf').value.trim();
    const dataNascimento = document.getElementById('dataNascimento').value.trim();
    const mensagemErro = document.getElementById('mensagemErroCadastro');

    mensagemErro.style.display = 'none';
    mensagemErro.textContent = '';

    // Validações
    if (!email || !password || !confirmPassword || !nome || !cpf || !dataNascimento) {
        mensagemErro.textContent = 'Todos os campos devem ser preenchidos.';
        mensagemErro.style.display = 'block';
        return;
    }

    if (password !== confirmPassword) {
        mensagemErro.textContent = 'As senhas não coincidem.';
        mensagemErro.style.display = 'block';
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        mensagemErro.textContent = 'Por favor, insira um e-mail válido.';
        mensagemErro.style.display = 'block';
        return;
    }

    const newUser = { email, password, nome, cpf, dataNascimento, solicitacoes: [] };
    localStorage.setItem(email, JSON.stringify(newUser));

    alert('Cadastro realizado com sucesso!');
    window.location.href = 'login.html';
}

// Função para adicionar uma nova solicitação de serviço
function incluirSolicitacao() {
    const servico = document.getElementById('servico').value.trim();
    const preco = document.getElementById('preco').textContent;
    const prazo = document.getElementById('prazo').textContent;
    const dataPrevista = document.getElementById('dataPrevista').textContent;

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        alert('Faça login para solicitar um serviço.');
        return;
    }

    const solicitacao = {
        servico,
        preco,
        prazo,
        dataPrevista,
        status: 'EM PROCESSO',
        dataPedido: new Date().toLocaleDateString('pt-BR'),
    };

    if (!currentUser.solicitacoes) {
        currentUser.solicitacoes = [];
    }
    currentUser.solicitacoes.push(solicitacao);

    // Atualiza o usuário no localStorage
    localStorage.setItem(currentUser.email, JSON.stringify(currentUser));
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    alert('Solicitação de serviço incluída com sucesso!');
    window.location.reload();
}

// Função para carregar as solicitações do usuário logado
function carregarSolicitacoes() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser && currentUser.solicitacoes) {
        const tabela = document.getElementById('tabelaServicos').getElementsByTagName('tbody')[0];
        tabela.innerHTML = ''; // Limpa a tabela antes de inserir novas linhas

        currentUser.solicitacoes.forEach((sol, index) => {
            const row = tabela.insertRow();
            row.innerHTML = `
                <td>${sol.dataPedido}</td>
                <td>${index + 1}</td>
                <td>${sol.servico}</td>
                <td>${sol.status}</td>
                <td>${sol.preco}</td>
                <td>${sol.dataPrevista}</td>
                <td><button onclick="excluirLinha(${index})">Excluir</button></td>
            `;
        });
    }
}

// Função para excluir uma solicitação específica
function excluirLinha(index) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser && currentUser.solicitacoes) {
        currentUser.solicitacoes.splice(index, 1);
        localStorage.setItem(currentUser.email, JSON.stringify(currentUser));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        alert('Solicitação excluída com sucesso!');
        window.location.reload();
    }
}

// Função para realizar o logout
function logout() {
    localStorage.removeItem('currentUser');
    alert('Você saiu da sua conta.');

    verificarLogin();
    atualizarInformacoesUsuario();
}

// Função para verificar login e atualizar links de navegação
function verificarLogin() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const loginLink = document.getElementById('loginLink');
    const logoutLink = document.getElementById('logoutLink');
    const solicitacaoLink = document.getElementById('solicitacaoLink');

    if (currentUser) {
        solicitacaoLink.style.display = 'inline';
        logoutLink.style.display = 'inline';
        loginLink.style.display = 'none';
    } else {
        solicitacaoLink.style.display = 'none';
        logoutLink.style.display = 'none';
        loginLink.style.display = 'inline';
    }
}

// Função para atualizar os detalhes do serviço selecionado
function atualizarDetalhesServico() {
    const servico = document.getElementById('servico').value;
    const preco = document.getElementById('preco');
    const prazo = document.getElementById('prazo');
    const dataPrevista = document.getElementById('dataPrevista');
    const dataAtual = new Date();

    if (servico === 'consultoria') {
        preco.textContent = 'R$ 500,00';
        prazo.textContent = '5 dias';
        dataAtual.setDate(dataAtual.getDate() + 5);
    } else if (servico === 'desenvolvimento') {
        preco.textContent = 'R$ 1500,00';
        prazo.textContent = '15 dias';
        dataAtual.setDate(dataAtual.getDate() + 15);
    } else if (servico === 'suporte') {
        preco.textContent = 'R$ 200,00';
        prazo.textContent = '2 dias';
        dataAtual.setDate(dataAtual.getDate() + 2);
    }

    dataPrevista.textContent = dataAtual.toLocaleDateString('pt-BR');
}

// Função para atualizar as informações de nome e email do usuário logado
function atualizarInformacoesUsuario() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const nomeUsuario = document.getElementById('usuarioNome');
    const emailUsuario = document.getElementById('usuarioEmail');

    if (currentUser) {
        nomeUsuario.textContent = currentUser.nome;
        emailUsuario.textContent = currentUser.email;
    } else {
        nomeUsuario.textContent = 'Usuário';
        emailUsuario.textContent = 'Não logado';
    }
}

// Carrega o conteúdo quando a página é carregada
document.addEventListener('DOMContentLoaded', () => {
    verificarLogin(); // Atualiza os links de navegação com base no status de login
    atualizarInformacoesUsuario(); // Atualiza o nome e email do usuário na interface
});
