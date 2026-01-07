export function contaPalavras (texto){
    const paragrafos = extraiParagrado (texto)
    const contagem = paragrafos.flatMap((paragrafo) => {
        if (!paragrafo) return [];
        return verificarpalavrasduplicadas (paragrafo); 
    }) 
    return contagem;
}

function extraiParagrado (texto) {
    return texto.toLowerCase().split('\n');
}

function limparPalavras (palavra) {
    return palavra.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
}

function verificarpalavrasduplicadas(texto) {
    const listaPalavras = texto.split(' ');
    const resultado = {};
    listaPalavras.forEach(palavra => {
        if (palavra.length >= 3) {
        const palavraLimpa = limparPalavras(palavra);
        resultado[palavraLimpa] = (resultado [palavra] || 0) + 1;
    }})
    return resultado;
}