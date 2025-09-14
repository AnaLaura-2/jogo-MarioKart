// 🏎️ Projeto: Simulador de Corrida estilo Mario Kart
// Desafio prático da formação Node.js na DIO

// Personagem 1
const player1 = {
    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0,
}

// Personagem 2
const player2 = {
    NOME: "Luigi",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0,
}

// Função que simula o lançamento de um dado de 6 lados
function rollDice() {
    return Math.floor(Math.random() * 6) + 1; // dado não vai de 0 a 5, então tem que somar +1 para ser de 1 a 6.
}

// Sorteia o tipo de bloco da pista: reta, curva ou confronto
function getRandomBlock() {
    const random = Math.random();
    if (random < 0.33) {
        return "RETA";
    } else if (random < 0.66) {
        return "CURVA";
    } else {
        return "CONFRONTO";
    }
}

// Mostra o resultado do dado + atributo
function logRollResult(nome, tipo, dado, atributo) {
    console.log(`${nome} 🎲 rolou um dado de ${tipo}: ${dado} + ${atributo} = ${dado + atributo}`);
}

// Motor da corrida
async function playRaceEngine(p1, p2) {
    for (let rodada = 1; rodada <= 5; rodada++) {
        console.log(`\n🏁 Rodada ${rodada}`);

        const bloco = getRandomBlock();
        console.log(`🛣️ Bloco sorteado: ${bloco}`);

        const dado1 = rollDice();
        const dado2 = rollDice();

        let total1 = 0;
        let total2 = 0;

        if (bloco === "RETA") {
            total1 = dado1 + p1.VELOCIDADE;
            total2 = dado2 + p2.VELOCIDADE;

            logRollResult(p1.NOME, "velocidade", dado1, p1.VELOCIDADE);
            logRollResult(p2.NOME, "velocidade", dado2, p2.VELOCIDADE);
        }

        if (bloco === "CURVA") {
            total1 = dado1 + p1.MANOBRABILIDADE;
            total2 = dado2 + p2.MANOBRABILIDADE;

            logRollResult(p1.NOME, "manobrabilidade", dado1, p1.MANOBRABILIDADE);
            logRollResult(p2.NOME, "manobrabilidade", dado2, p2.MANOBRABILIDADE);
        }

        if (bloco === "CONFRONTO") {
            const poder1 = dado1 + p1.PODER;
            const poder2 = dado2 + p2.PODER;

            console.log(`${p1.NOME} confrontou com ${p2.NOME}! 🥊`);

            logRollResult(p1.NOME, "poder", dado1, p1.PODER);
            logRollResult(p2.NOME, "poder", dado2, p2.PODER);

            if (poder1 > poder2 && p2.PONTOS > 0) {
                console.log(`${p1.NOME} venceu o confronto! ${p2.NOME} perdeu 1 ponto 🐢`);
                p2.PONTOS--;
            }

            if (poder2 > poder1 && p1.PONTOS > 0) {
                console.log(`${p2.NOME} venceu o confronto! ${p1.NOME} perdeu 1 ponto 🐢`);
                p1.PONTOS--;
            }

            if (poder1 === poder2) {
                console.log("Confronto empatado! Nenhum ponto foi perdido.");
            }
        }

        // Só marca ponto se não for confronto
        if (bloco !== "CONFRONTO") {
            if (total1 > total2) {
                console.log(`${p1.NOME} marcou 1 ponto! 🏁`);
                p1.PONTOS++;
            } else if (total2 > total1) {
                console.log(`${p2.NOME} marcou 1 ponto! 🏁`);
                p2.PONTOS++;
            } else {
                console.log("Empate! Ninguém marcou ponto nesta rodada.");
            }
        }

        console.log("_____________________________");
    }
}

// Mostra o vencedor
function declareWinner(p1, p2) {
    console.log("\n🏁 Resultado Final:");
    console.log(`${p1.NOME}: ${p1.PONTOS} ponto(s)`);
    console.log(`${p2.NOME}: ${p2.PONTOS} ponto(s)`);

    if (p1.PONTOS > p2.PONTOS) {
        console.log(`\n🏆 ${p1.NOME} venceu a corrida!`);
    } else if (p2.PONTOS > p1.PONTOS) {
        console.log(`\n🏆 ${p2.NOME} venceu a corrida!`);
    } else {
        console.log("🏁 A corrida terminou em empate!");
    }
}

// Função principal autoinvocada
(async function main() {
    console.log(`🚨 Corrida entre ${player1.NOME} e ${player2.NOME} iniciando...\n`);
    await playRaceEngine(player1, player2);
    declareWinner(player1, player2);
})();