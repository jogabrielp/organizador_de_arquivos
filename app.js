const fs = require('node:fs').promises;
const path = require('node:path');

async function lerArquivo(){
    try {
        const caminho = path.join(__dirname, 'teste', 'texto.txt')
        const leitura = await fs.readFile(caminho, 'utf8');
        console.log(leitura);
    } catch (err) {
        console.log('Problema: ', err.message);
    }
}

async function local(){
    // criar uma funcao que consiga adaptar o endereco alvo.
}

async function listarArquivos(){
    try {
        const caminho = path.join(__dirname, 'teste');
        const arquivos = fs.readdir(caminho);
        return arquivos;

    } catch (err){
        console.log('Erro na function listarArquivos: ', err);
    }
}

function separarArquivos(){
    const arquivos = listarArquivos();

    const lugar_atual_file = path.join('teste/texto.txt');
    const dir_alvo = path.join(__dirname, 'teste/txt');
    const file_dir_alvo = path.join(__dirname, 'teste/txt', 'texto.txt')

    try {
        fs.rename(lugar_atual_file, file_dir_alvo)

    } catch(err){
        console.log('Erro na function separarArquivos: ', err);
    }
}