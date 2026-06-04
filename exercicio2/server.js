// OBJETIVO: Retornar um array de alunos cadastrados no servidor

const http = require('http');
const port = 3000;

const alunos = [
    {id: 1, nome: 'Miguel', turma: '2DS', curso: 'Desenvolvimento de Sistemas'},
    {id: 2, nome: 'Ana Clara', turma: '1MEC', curso: 'Mecânica'},
    {id: 3, nome: 'João Carlos', turma: '2DS', curso: 'Desenvolvimento de Sistemas'},
    {id: 4, nome: 'Eduarda', turma: '2LOG', curso: 'Logistica'},
    {id: 5, nome: 'Yuri', turma: '2DS', curso: 'Desenvolvimento de Sistemas'},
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

const server = http.createServer((req, res)=> {

    //GET /
    if (req.url === '/' && req.method === 'GET') {
        rotaGetInicial(res);
    } 

    //GET /sobre
    else if (req.url === '/sobre' && req.method === 'GET') {
        rotaGetSobre(res);
    }

    //GET /status
    else if (req.url === '/status' && req.method === 'GET') {
        rotaGetStatus(res);
    }

    //GET /alunos
    else if (req.url === '/alunos' && req.method === 'GET') {
        rotaGetAlunos(res);
    }
    
    //caso não for nenhuma -> erro 404
    else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ erro: "ERRO 404: Essa rota não existe." }));
    }

});


server.listen(port, () => {
    console.log(`Página Inicial rodando em http://localhost:${port}/`);
    console.log(`Página /sobre rodando em http://localhost:${port}/sobre`);
    console.log(`Página /status rodando em http://localhost:${port}/status`);
    console.log(`Página /alunos rodando em http://localhost:${port}/alunos`);
});