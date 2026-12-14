import fs from 'node:fs/promises';
import path from 'node:path';

async function listarArquivos(local){
    try {
        const caminho = path.join(local);
        const arquivos = await fs.readdir(caminho, { withFileTypes: true }); // cria um array com todos os elementos da pasta escolhida
        return arquivos;

    } catch (err){
        console.log('Erro ao tentar encontrar a pasta.', err);
    }
}

async function moverArquivos(file, caminho){
    const nome_extensao = path.extname(`${file}`).slice(1); // exemplo: texto.txt -> txt
    const lugar_atual_file = path.join(caminho, file); 
    const dir_alvo = path.join(caminho, nome_extensao);
    const file_dir_alvo = path.join(dir_alvo, file);
    
    await fs.mkdir(dir_alvo, {recursive : true}); // cria uma pasta com o nome da extensao


    await fs.rename(lugar_atual_file, file_dir_alvo); // move o arquivo para a nova pasta
}

async function separarArquivos(caminho){

    try {
        const arquivos = await listarArquivos(caminho);

        for(const arquivo of arquivos){
            await moverArquivos(arquivo.name, caminho);
            
            if (arquivo.isFile()){
                console.log(`Movendo o ${arquivo.name}...`);
            }
        }
        console.log('Operação concluída.');

    } catch(err){
        console.log('Erro na function separarArquivos: ', err);
    }
}

async function execucao(){
    try {
        const caminho = process.argv[2];
        separarArquivos(caminho);

    } catch (err) {

    }
}

execucao()