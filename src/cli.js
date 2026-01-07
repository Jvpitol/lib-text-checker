
import fs from 'fs';
import path from 'path';
import tratarErros from './erros/funcoesErros.js';
import { contaPalavras } from './index.js';
import { montarSaidaArquivo }  from './helpers.js'; 
import { Command } from 'commander';
import chalk from 'chalk'


const program = new Command ();
program
.version('0.0.1')
.option('-t, --texto <string>', 'caminho do texto a ser processado')
.option('-d, --destino <string>', 'caminho da pasta onde salvar o arquivo de resultado')
.action ((options) => {
    const { texto, destino } = options;

    if (!texto || !destino) {
        console.error (chalk.red('erro: Favor inserir caminho de origem e destino'));
        program.help();
        return;
    }
    const caminhoTexto = path.resolve(texto);
    const caminhoDestino = path.resolve(destino);

    try {
        processarArquivo(caminhoTexto, caminhoDestino);
        console.log (chalk.green( 'Texto processado com sucesso'));
    } catch (erro) {
        console.log ('ocorreu um erro no processamento', erro);
    }
})

program.parse();

function processarArquivo (texto, destino){ 
fs.readFile(texto, 'utf-8', (erro, texto) => {
    try {
        if (erro) throw erro;
        const resultado = contaPalavras (texto);
        criarESalvar (resultado, destino);
    } catch (erro) {
        console.log (tratarErros(erro));
    }    
}) 
}
async function criarESalvar (listaPalavras, endereco){
    const arquivoNovo = `${endereco}/resultado.txt`;
    const textoPalavras = montarSaidaArquivo(listaPalavras);
    try {
        await fs.promises.writeFile(arquivoNovo, textoPalavras);
        console.log ('Arquivo criado');
    } catch (erro) {
        throw erro
    }
}