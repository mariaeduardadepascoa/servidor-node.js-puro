// OBJETIVO: Melhorar o servidor mudando o handleRoutes
// --> 404 quando a rota não existe 
// --> 405 quando a rota existe, mas o método HTTP está errado.

const http = require('http');
const port = 3000;

const produtos = [
    { id: 1, nome: 'Desinfetante', categoria: 'limpeza', preco: 15.00 },
    { id: 2, nome: 'Escova de dente', categoria: 'higiene', preco: 10.00 },
    { id: 3, nome: 'Sabão em pó', categoria: 'limpeza', preco: 20.00 },
    { id: 4, nome: 'Casa da barbie', categoria: 'brinquedos', preco: 55.90 },
    { id: 5, nome: 'Tapete', categoria: 'casa', preco: 15.00 },
    { id: 6, nome: 'Kit copo', categoria: 'casa', preco: 21.50 },
    { id: 7, nome: 'Quebra-cabeça', categoria: 'brinquedos', preco: 42.90 },
    { id: 8, nome: 'Pasta de dente', categoria: 'higiene', preco: 11.10 },
    { id: 9, nome: 'Bala fini', categoria: 'doces', preco: 2.50 },
    { id: 10, nome: 'Kinder Ovo', categoria: 'doces', preco: 8.25 },
]
const alunos = [
    { id: 1, nome: 'Miguel', turma: '2DS', curso: 'Desenvolvimento de Sistemas' },
    { id: 2, nome: 'Ana Clara', turma: '1MEC', curso: 'Mecânica' },
    { id: 3, nome: 'João Carlos', turma: '2DS', curso: 'Desenvolvimento de Sistemas' },
    { id: 4, nome: 'Eduarda', turma: '2LOG', curso: 'Logistica' },
    { id: 5, nome: 'Yuri', turma: '2DS', curso: 'Desenvolvimento de Sistemas' },
]

function rotaGetInicial(res) {
    res.statusCode = 200;
    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(JSON.stringify({
        titulo: 'Você está na página INICIAL do servidor',
        opcaoTitulo: 'Para ir para outras páginas basta utilizar o método GET e algum dos comandos abaixo na url do servidor:',
        opcoes: 'GET /sobre : página sobre o servidor | GET /status : página sobre o status do servidor'
    }));
}

function rotaGetSobre(res) {
    res.statusCode = 200;
    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(JSON.stringify({
        titulo: 'Você está na página SOBRE do servidor',
        descricao: 'Esse servidor utiliza apenas o módulo nativo HTTP do Node.js e foi criado para um exercício da matéria de PW do meu segundo ano de Desenvolvimento de Sistemas na ETEC Bento Quirino',
    }));
}

function rotaGetStatus(res) {
    res.statusCode = 200;
    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(JSON.stringify({
        titulo: 'Você está na página de STATUS do servidor',
        status: true,
        statusMensagem: 'O servidor se encontra ativo e funcionando normalmente.',
    }));
}

function rotaGetAlunos(res) {
    res.statusCode = 200;
    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(JSON.stringify({
        titulo: 'Você está na página de ALUNOS do servidor',
        descricao: 'Nesta página há uma lista de alunos cadastrados nesse servidor.',
        objetoAlunos: alunos
    }));
}

function rotaGetAlunoEspecifico(res, aluno) {
    res.statusCode = 200;
    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(JSON.stringify(aluno));
}

function rotaGetProdutos(res) {
    res.statusCode = 200;
    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(JSON.stringify({
        titulo: 'Você está na página de PRODUTOS do servidor',
        descricao: 'Nesta página há uma lista de todos os produtos cadastrados nesse servidor.',
        objetoProdutos: produtos
    }));

}

function rotaGetProdutosEspecificos(res, produtosCategoria) {
    res.statusCode = 200;
    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(JSON.stringify(produtosCategoria));
}

function createAluno(req, res) { //função do POST aluno
    let body = '';
    req.on('data', (chunk) => {
        body += chunk;
    });

    req.on('end', () => {
        const novoAluno = JSON.parse(body);

        // validação caso faltar campos
        if (!novoAluno.nome || !novoAluno.turma) {
            res.writeHead(400, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({
                erro: "ERRO 400: Os campos nome e turma são obrigatórios."
            }));
        }

        // cria o novo aluno
        const alunoCadastrado = {
            id: alunos.length + 1,
            nome: novoAluno.nome,
            turma: novoAluno.turma,
            curso: novoAluno.curso
        };

        alunos.push(alunoCadastrado); //envia esse novo aluno para o objeto alunos

        //dados corretos:
        sendJson(res, 201, {
            mensagem: "Aluno cadastrado com sucesso.",
            aluno: alunoCadastrado
        });

    });
}

function updateAluno(req, res) { //função do PUT aluno
    const id = Number(req.url.split('/')[2]);

    const posicaoAluno = alunos.findIndex(a => a.id === id);

    // se o aluno não for encontrado
    if (posicaoAluno === -1) {
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
            erro: "ERRO 404: Esse aluno não está cadastrado no servidor."
        }));
    }

    let body = '';

    req.on('data', (chunk) => {
        body += chunk;
    });

    req.on('end', () => {

        const dadosAtualizados = JSON.parse(body);


        if (dadosAtualizados.nome) {
            alunos[posicaoAluno].nome = dadosAtualizados.nome; // atualiza o nome
        }

        if (dadosAtualizados.turma) {
            alunos[posicaoAluno].turma = dadosAtualizados.turma; // atualiza a turma
        }

        sendJson(res, 200, {
            mensagem: "Aluno atualizado com sucesso.",
            aluno: alunos[posicaoAluno]
        });

    });
}

function deleteAluno(req, res) { //função do DELETE aluno
    const id = Number(req.url.split('/')[2]);
    const posicaoAluno = alunos.findIndex(a => a.id === id);

    if (posicaoAluno === -1) {
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
            erro: "ERRO 404: Esse aluno não está cadastrado no servidor."
        }));
    }

    alunos.splice(posicaoAluno, 1); //remove o aluno do array
    res.writeHead(204);
    res.end();
}

function rotaPagina(res) { //rota da página
    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    res.end(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Minha Página</title>
        </head>
        <body>
            <h1>Bem-vindo ao meu servidor!</h1>
            <p>Esta é uma página HTML criada com Node.js puro para minha atividade de PW2.</p>

            <ul>
                <li>Item 1</li>
                <li>Item 2</li>
                <li>Item 3</li>
            </ul>
        </body>
        </html>
    `);
}

function rotaApiStatus(res) {
    sendJson(res, 200, {
        status: true,
        mensagem: "Servidor funcionando normalmente."
    });
}

function sendJson(res, status, data) {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
}

function notFound(res) {
    sendJson(res, 404, {
        erro: "ERRO 404: Essa rota não existe."
    });
}

function handleRoutes(req, res) {

    // Rota /
    if (req.url === "/") {

        if (req.method === "GET") {
            return rotaGetInicial(res);
        }

        return sendJson(res, 405, {
            erro: "ERRO 405: Método HTTP não permitido para esta rota."
        });
    }

    // Rota /sobre
    else if (req.url === "/sobre") {

        if (req.method === "GET") {
            return rotaGetSobre(res);
        }

        return sendJson(res, 405, {
            erro: "ERRO 405: Método HTTP não permitido para esta rota."
        });
    }

    // Rota /status
    else if (req.url === "/status") {

        if (req.method === "GET") {
            return rotaGetStatus(res);
        }

        return sendJson(res, 405, {
            erro: "ERRO 405: Método HTTP não permitido para esta rota."
        });
    }

    // Rota /alunos
    else if (req.url === "/alunos") {

        if (req.method === "GET") {
            return rotaGetAlunos(res);
        }

        if (req.method === "POST") {
            return createAluno(req, res);
        }

        return sendJson(res, 405, {
            erro: "ERRO 405: Método HTTP não permitido para esta rota."
        });
    }

    // Rota /alunos/:id
    else if (req.url.startsWith("/alunos/")) {

        if (req.method === "GET") {

            const id = Number(req.url.split("/")[2]);
            const aluno = alunos.find(a => a.id === id);

            if (aluno) {
                return rotaGetAlunoEspecifico(res, aluno);
            }

            return sendJson(res, 404, {
                erro: "ERRO 404: Esse aluno não está cadastrado."
            });
        }

        if (req.method === "PUT") {
            return updateAluno(req, res);
        }

        if (req.method === "DELETE") {
            return deleteAluno(req, res);
        }

        return sendJson(res, 405, {
            erro: "ERRO 405: Método HTTP não permitido para esta rota."
        });
    }

    // Rota /produtos
    else if (req.url.startsWith("/produtos")) {

        if (req.method === "GET") {

            const url = new URL(req.url, `http://${req.headers.host}`);
            const categoria = url.searchParams.get("categoria");

            if (categoria) {
                const produtosCategoria = produtos.filter(
                    p => p.categoria === categoria
                );

                return rotaGetProdutosEspecificos(res, produtosCategoria);
            }

            return rotaGetProdutos(res);
        }

        return sendJson(res, 405, {
            erro: "ERRO 405: Método HTTP não permitido para esta rota."
        });
    }

    // Rota /pagina
    else if (req.url === "/pagina") {

        if (req.method === "GET") {
            return rotaPagina(res);
        }

        return sendJson(res, 405, {
            erro: "ERRO 405: Método HTTP não permitido para esta rota."
        });
    }

    // Rota /api/status
    else if (req.url === "/api/status") {

        if (req.method === "GET") {
            return rotaApiStatus(res);
        }

        return sendJson(res, 405, {
            erro: "ERRO 405: Método HTTP não permitido para esta rota."
        });
    }

    // 404
    else {

        return sendJson(res, 404, {
            erro: "ERRO 404: Essa rota não existe."
        });
    }
}

const server = http.createServer((req, res) => {
    handleRoutes(req, res);
});


server.listen(port, () => {
    console.log(`Página Inicial rodando em http://localhost:${port}/`);
    console.log(`Página /sobre rodando em http://localhost:${port}/sobre`);
    console.log(`Página /status rodando em http://localhost:${port}/status`);
    console.log(`Página /alunos rodando em http://localhost:${port}/alunos`);
    console.log(`Página /alunos/id rodando em http://localhost:${port}/alunos/`);
    console.log(`Página /produtos rodando em http://localhost:${port}/produtos`);
    console.log(`Página /produtos/produtos?categoria=categoria rodando em http://localhost:${port}/produtos/`);
    console.log(`POST /alunos disponível para cadastro de alunos`);
    console.log(`PUT /alunos disponível para a edição de info's de alunos`);
    console.log(`DELETE /alunos disponível para a exclusão de alunos`);
    console.log(`Página HTML rodando em http://localhost:${port}/pagina`);
    console.log(`API Status rodando em http://localhost:${port}/api/status`);
});