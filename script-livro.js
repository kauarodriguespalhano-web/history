// Banco de dados das páginas do livro
const capitulos = {
    1: {
        titulo: "Capítulo 1: A Floresta das Sombras",
        texto: "Kauã se encontra no início de uma trilha escura na lendária Floresta das Sombras. Dizem que um tesouro antigo está escondido no coração da floresta, mas ninguém nunca retornou. O vento sopra frio nas árvores.",
        opcoes: [
            { texto: "Seguir pelo caminho iluminado pela lua", destino: 2 },
            { texto: "Entrar na caverna escura à esquerda", destino: 3 }
        ],
        proximaPadrao: 2
    },
    2: {
        titulo: "Capítulo 2: O Caminho Lunar",
        texto: "O caminho iluminado parece seguro, mas de repente Kauã ouve passos pesados atrás dele. Um lobo gigante de olhos vermelhos salta dos arbustos! Ele rosna, bloqueando a sua retirada.",
        opcoes: [
            { texto: "Lutar contra o lobo usando seu cajado", destino: 4 },
            { texto: "Subir rapidamente em uma árvore próxima", destino: 5 }
        ],
        proximaPadrao: 4
    },
    3: {
        titulo: "Capítulo 3: A Caverna Misteriosa",
        texto: "Dentro da caverna, o som gotejante da água ecoa. Kauã encontra um baú antigo coberto de poeira e runas mágicas brilhantes. O baú parece trancado por um enigma.",
        opcoes: [
            { texto: "Tentar forçar o baú com uma pedra", destino: 6 },
            { texto: "Ignorar o baú e ir mais fundo na caverna", destino: 7 }
        ],
        proximaPadrao: 6
    },
    4: {
        titulo: "Fim de Jogo: Destino Cruel",
        texto: "Kauã corajosamente tenta enfrentar a fera, mas o lobo é rápido demais. Suas forças falham e a floresta clama mais uma vítima. A aventura terminou aqui.",
        opcoes: [
            { texto: "Recomeçar a História", destino: 1 }
        ],
        proximaPadrao: 1
    },
    5: {
        titulo: "Capítulo 4: O Topo das Árvores",
        texto: "Kauã escala o carvalho velozmente. O lobo tenta pular, mas não o alcança. Lá de cima, Kauã avista o brilho do tesouro no topo de uma colina próxima! Ele encontrou a rota final.",
        opcoes: [
            { texto: "Ir em direção ao brilho do tesouro (Vitória)", destino: 8 }
        ],
        proximaPadrao: 8
    },
    6: {
        titulo: "Fim de Jogo: A Armadilha",
        texto: "Ao golpear o baú com a pedra, as runas brilham intensamente vermelhas. Uma explosão mágica de chamas consome o local. A ganância foi o seu fim.",
        opcoes: [
            { texto: "Recomeçar a História", destino: 1 }
        ],
        proximaPadrao: 1
    },
    7: {
        titulo: "Capítulo 5: O Abismo",
        texto: "Caminhando pela escuridão da caverna, o chão cede de repente. Kauã cai em um labirinto subterrâneo desconhecido. Uma nova jornada sombria começa...",
        opcoes: [
            { texto: "Continuar explorando o labirinto (Continua...)", destino: 1 }
        ],
        proximaPadrao: 1
    },
    8: {
        titulo: "Vitória: O Lendário Explorador",
        texto: "Kauã alcança o topo da colina e encontra o Amuleto do Sol. A escuridão da floresta se dissipa e ele se torna o maior aventureiro do reino! Parabéns!",
        opcoes: [
            { texto: "Jogar Novamente", destino: 1 }
        ],
        proximaPadrao: 1
    }
};

let paginaAtual = 1;
let historicoPaginas = []; 

function renderizarPagina(idCapitulo, salvandoHistorico = true) {
    const capitulo = capitulos[idCapitulo];
    
    document.getElementById("titulo-capitulo").innerText = capitulo.titulo;
    document.getElementById("texto").innerText = capitulo.texto;
    document.getElementById("pagina-atual").innerText = `Pág. ${idCapitulo}`;

    const containerOpcoes = document.getElementById("opcoes");
    containerOpcoes.innerHTML = "";

    capitulo.opcoes.forEach(opcao => {
        const botao = document.createElement("button");
        botao.className = "btn-opcao";
        botao.innerText = opcao.texto;
        botao.onclick = () => irParaPagina(opcao.destino);
        containerOpcoes.appendChild(botao);
    });

    if (salvandoHistorico && idCapitulo !== paginaAtual) {
        historicoPaginas.push(paginaAtual);
    }
    paginaAtual = idCapitulo;

    document.getElementById("btn-voltar").disabled = historicoPaginas.length === 0;
}

function irParaPagina(idDestino) {
    renderizarPagina(idDestino);
}

function voltarPagina() {
    if (historicoPaginas.length > 0) {
        const paginaAnterior = historicoPaginas.pop();
        renderizarPagina(paginaAnterior, false); 
    }
}

function proximaPagina() {
    const proximo = capitulos[paginaAtual].proximaPadrao;
    irParaPagina(proximo);
}

// Inicializa o livro assim que o script é carregado
renderizarPagina(1);
