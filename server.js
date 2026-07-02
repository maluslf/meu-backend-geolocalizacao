// Importa os módulos que instalamos via npm
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000; // O servidor vai rodar nesse endereço: http://localhost:3000

// Configurações essenciais
app.use(cors());          // Permite que arquivos de fora (como seu index.html) façam requisições aqui
app.use(express.json());  // Ensina o servidor a ler o formato JSON enviado pelo Front-End

// Rota POST onde o front-end vai "bater" para entregar os dados
app.post('/api/salvar-localizacao', (req, res) => {
    // Extrai os dados que vieram dentro do corpo (body) da requisição
    const { lat, lng, dispositivo } = req.body;

    // IMPRIME NO PROMPT DE COMANDO DO SERVIDOR OS DADOS CAPTURADOS
    console.log(`\n==================================================`);
    console.log(`[ALERTA] DADOS RECEBIDOS DO CLIENTE COM SUCESSO!`);
    console.log(`Latitude capturada : ${lat}`);
    console.log(`Longitude capturada: ${lng}`);
    console.log(`Navegador do Usuário: ${dispositivo}`);
    console.log(`==================================================`);

    // Responde ao navegador que recebemos a encomenda de dados
    res.status(200).json({ 
        status: "sucesso", 
        mensagem: "Servidor diz: Coordenadas gravadas na console com sucesso!" 
    });
});

// Inicializa o servidor na porta definida
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando lindamente em http://localhost:${PORT}`);
    console.log(`Deixe esta janela aberta. Aguardando dados do front-end...`);
});