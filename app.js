import fs from 'node:fs/promises';
import path from 'node:path';

async function listarArquivos(local){
    try {
        const caminho = path.join(local);
        const arquivos = await fs.readdir(caminho, { withFileTypes: true }); // cria um array com todos os elementos da pasta escolhida

        return arquivos.filter( item => item.isFile() == true);

    } catch (err){
        console.log('Erro ao tentar encontrar a pasta.', err);
        return [] // evita erro na separarArquivos
    }
}

async function moverArquivos(file, caminho){
    const nome_extensao = path.extname(`${file}`).slice(1).toLowerCase() || 'sem_extensao' ; // exemplo: texto.txt -> txt
    const lugar_atual_file = path.join(caminho, file); 
    const dir_alvo = path.join(caminho, nome_extensao);
    const file_dir_alvo = path.join(dir_alvo, file);
    
    const pastaCriada = await fs.mkdir(dir_alvo, {recursive : true}); // cria uma pasta com o nome da extensao

    if (pastaCriada){
        console.log(`Criando a pasta: ${nome_extensao}`);
    }

    await fs.rename(lugar_atual_file, file_dir_alvo); // move o arquivo para a nova pasta
}

async function separarArquivos(caminho){
    try {
        if (!caminho){ // verificação do caminho
            return console.log('Insira o caminho da pasta.') ;
        }

        const arquivos = await listarArquivos(caminho);

        if(arquivos.length === 0){ // se arquivos estiver vazio
            console.log('Não há arquivos para ser movidos.');

        } else {
                for(const arquivo of arquivos){
                await moverArquivos(arquivo.name, caminho);
            
                console.count(`Total: ${arquivos.length} | Movidos`);
            
            }
            console.log('Operação concluída.');
        }

    } catch(err){
        console.log('Erro ao separar os arquivos: ', err);
    }
}

separarArquivos(process.argv[2]);