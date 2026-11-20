import fs from 'node:fs/promises';
import path from 'node:path';

async function lerArquivo(){
    try {
        const caminho = path.join(import.meta.dirname, 'teste', 'texto.txt')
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
        const caminho = path.join(import.meta.dirname, 'teste');
        const arquivos = await fs.readdir(caminho);
        return arquivos;

    } catch (err){
        console.log('Erro ao tentar encontrar a pasta: ', err);
    }
}

async function moverArquivos(file){
    const nome_extensao = path.extname(`${file}`).slice(1);
    const lugar_atual_file = path.join(`teste/${file}`);
    const dir_alvo = path.join(import.meta.dirname, `teste/${nome_extensao}`);
    const file_dir_alvo = path.join(dir_alvo, `${file}`);
            
    await fs.mkdir(dir_alvo, {recursive : true});

    await fs.rename(lugar_atual_file, file_dir_alvo);
}

async function separarArquivos(){
    const arquivos = await listarArquivos();

    try {
        for(const arquivo of arquivos){
            await moverArquivos(arquivo);
            console.log(`Movendo o ${arquivo}...`);
        }

    } catch(err){
        console.log('Erro na function separarArquivos: ', err);
    }
    console.log('todos movidos!');
}

separarArquivos()