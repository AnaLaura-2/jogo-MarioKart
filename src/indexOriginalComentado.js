const player1 = {
    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0,
}

const player2 = {
    NOME: "Luigi",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0,
}

function rollDice() { // async não acontece junto com as outras, posso pedir para esperar uma coisa terminar e depois iniciar.
    return Math.floor(Math.random() * 6) + 1; // dado não vai de 0 a 5, então tem que somar +1 para ser de 1 a 6.
}

function getRandomBlock() { // faz parte do sortear bloco
    let random = Math.random()
    let result

    // switch(true) é válido, mas usei if/else aqui pra ficar mais simples de entender
    if (random < 0.33) {
        result = "RETA"
    } else if (random < 0.66) {
        result = "CURVA"
    } else {
        result = "CONFRONTO"
    }

    return result
}

function logRollResult(characterName, block, diceResult, attribute) {
    console.log(`${characterName} 🎲 rolou um dado de ${block}: ${diceResult} + ${attribute} = ${diceResult + attribute}`)
}

async function playRaceEngine(character1, character2) {
    for (let round = 1; round <= 5; round++) {
        console.log(`🏁 Rodada ${round}`);

        // sortear bloco
        let block = getRandomBlock();
        console.log(`Bloco: ${block}`);

        // rolar os dados
        let diceResult1 = rollDice();
        let diceResult2 = rollDice();

        // teste de habilidade
        let TotalTesteSkill1 = 0;
        let TotalTesteSkill2 = 0;

        if (block === "RETA") { // 3 sinais de = para comparar string
            TotalTesteSkill1 = diceResult1 + character1.VELOCIDADE;
            TotalTesteSkill2 = diceResult2 + character2.VELOCIDADE;

            await logRollResult(
                character1.NOME,
                "velocidade",
                diceResult1,
                character1.VELOCIDADE
            );

            await logRollResult(
                character2.NOME,
                "velocidade",
                diceResult2,
                character2.VELOCIDADE
            );
        }

        if (block === "CURVA") {
            TotalTesteSkill1 = diceResult1 + character1.MANOBRABILIDADE;
            TotalTesteSkill2 = diceResult2 + character2.MANOBRABILIDADE;

            await logRollResult(
                character1.NOME,
                "manobrabilidade",
                diceResult1,
                character1.MANOBRABILIDADE
            );

            await logRollResult(
                character2.NOME,
                "manobrabilidade",
                diceResult2,
                character2.MANOBRABILIDADE
            );
        }

        if (block === "CONFRONTO") {
            let powerResult1 = diceResult1 + character1.PODER;
            let powerResult2 = diceResult2 + character2.PODER;

            console.log(`${character1.NOME} confrontou com ${character2.NOME}! 🥊`);

            await logRollResult(
                character1.NOME,
                "poder",
                diceResult1,
                character1.PODER
            );

            await logRollResult(
                character2.NOME,
                "poder",
                diceResult2,
                character2.PODER
            );

            if (powerResult1 > powerResult2 && character2.PONTOS > 0) {
                console.log(`${character1.NOME} venceu o confronto! ${character2.NOME} perdeu 1 ponto 🐢`);
                character2.PONTOS--;
            } // isso é a mesma coisa que o character2.PONTOS... desse jeito fica melhor pra chamar função

            // character2.PONTOS -= powerResult1 > powerResult2 && character2.PONTOS > 0 ? 1 : 0; // isso é o mesmo que o if abaixo, chama-se if ternário
            // if(powerResult1 > powerResult2){
            //     if(character2.PONTOS > 0)
            //     character2.PONTOS--;
            // }

            if (powerResult2 > powerResult1 && character1.PONTOS > 0) {
                console.log(`${character2.NOME} venceu o confronto! ${character1.NOME} perdeu 1 ponto 🐢`);
                character1.PONTOS--;
            }

            console.log(powerResult2 === powerResult1 ? "Confronto empatado! Nenhum ponto foi perdido" : "");
        }

        // Verificando o ganhador - MAS SÓ SE NÃO FOR CONFRONTO
        if (block !== "CONFRONTO") {
            if (TotalTesteSkill1 > TotalTesteSkill2) {
                console.log(`${character1.NOME} marcou um ponto!`);
                character1.PONTOS++;
            } else if (TotalTesteSkill2 > TotalTesteSkill1) {
                console.log(`${character2.NOME} marcou um ponto!`);
                character2.PONTOS++;
            } else {
                console.log("Empate! Ninguém marcou ponto nesta rodada.");
            }
        }

        console.log("_____________________________")
    }
}

function declareWinner(character1, character2) {
    console.log("Resultado Final: ")
    console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`)
    console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`)

    if (character1.PONTOS > character2.PONTOS) {
        console.log(`\n${character1.NOME} venceu a corrida! Parabéns! 🏆`)
    } else if (character2.PONTOS > character1.PONTOS) {
        console.log(`\n${character2.NOME} venceu a corrida! Parabéns! 🏆`)
    } else {
        console.log("A corrida terminou em empate!");
    }
}

(async function main() { // parênteses na função para dizer que ela é autoinvocada
    console.log(`🏁🚨 Corrida entre ${player1.NOME} e ${player2.NOME} começando...\n`);

    await playRaceEngine(player1, player2); // await vai esperar a função executar antes de executar outra
    declareWinner(player1, player2);
})();
