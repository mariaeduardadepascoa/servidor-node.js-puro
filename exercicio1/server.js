// OBJETIVO: Servidor que usa apenas o módulo nativo http, roda na porta 3000 e responde às rotas GET /, GET /sobre e GET /status. 
// --> cada rota deve retornar JSON com uma mensagem diferente
// --> /status deve informar também se o servidor está ativo.
// --> prints/testes das três URLs funcionando no navegador

const http = require('http');
const port = 3000;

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
});