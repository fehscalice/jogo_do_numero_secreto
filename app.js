let numerosSorteados = [];
let numeroMaximo = 100;
let numeroMinimo = 1;
let tentativas = 1;

function numeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroMaximo + numeroMinimo);
    let quantidadeElementosLista = numerosSorteados.length;

    if (quantidadeElementosLista == numeroMaximo) {
        numerosSorteados = [];
    }

    if (numerosSorteados.includes(numeroEscolhido)) {
        return numeroAleatorio();
    } else {
        numerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function exibirTexto(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;

    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function mostrarTentativa() {
    console.log(`Tentativa ${tentativas}`);
}

function limparCampo() {
    campo = document.querySelector('input');
    campo.value = '';
}

function mensagemInicial() {
exibirTexto('h1', 'Jogo do número secreto'); // título
exibirTexto('p', `Escolha um número entre 1 e ${numeroMaximo}`); // ordem ao jogador
}

function reiniciarJogo() {
    numeroSecreto = numeroAleatorio();
    tentativas = 1;
    limparCampo();
    mensagemInicial();
    console.log('');
    console.log(`O novo número secreto é ${numeroSecreto}`);
    console.log('');
    mostrarTentativa();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}

mensagemInicial();
let numeroSecreto = numeroAleatorio();
console.log(`O numero secreto é ${numeroSecreto}`);
console.log('');
mostrarTentativa();

function verificarChute() {
    let chute = document.querySelector('input').value;
    console.log(`Chute foi ${chute}`);
    console.log(chute == numeroSecreto);

    if (chute == numeroSecreto) {
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativa = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa} :)`;
        exibirTexto('h1', 'Acertou!');
        exibirTexto('p', mensagemTentativa);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else {
        exibirTexto('h1', 'Errou!');
        tentativas++;
        limparCampo();
        console.log('');
        console.log(`Tentativa ${tentativas}`);
        if (chute < numeroSecreto) {
            exibirTexto('p', `O número é maior que ${chute}`);
        }
        else {
            exibirTexto('p', `O número é menor que ${chute}`);
        }
    }
} 