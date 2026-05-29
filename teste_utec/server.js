const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const FILE_PATH = path.join(__dirname, 'dados.json');

//ler dados 
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

//reebe dados e salva no json 
app.post('/salvar', (req, res) => {
    const { nome, email } = req.body;
    const novoUsuario = { nome, email, data: new Date().toISOString() };

    // Ler o conteúdo atual do arquivo JSON
    fs.readFile(FILE_PATH, 'utf8', (err, data) => {
        let listaUsuarios = [];
        if (!err && data) {
            try {
                listaUsuarios = JSON.parse(data);
            } catch (parseErr) {
                console.error("Erro ao ler o JSON, resetando a lista:", parseError);
                listaUsuarios = [];
            }
        }

        // Adicionar o novo usuário à lista
        listaUsuarios.push(novoUsuario);

        // Escrever a lista atualizada de volta ao arquivo JSON
        fs.writeFile(FILE_PATH, JSON.stringify(listaUsuarios, null, 2), 'utf8', (writeErr) => {
            if (writeErr) {
                return res.status(500).json({ message: 'Erro ao salvar dados.' });
            }

            // sucesso 
            res.send(`
                <h1>Dados salvos com sucesso!</h1>
                <a href="/">Voltar para o formulário</a>
            `);
        });
    });
});
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:3000`);
});          