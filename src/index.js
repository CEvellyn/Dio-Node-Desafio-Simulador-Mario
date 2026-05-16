    const player1 = {
    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 5,
    PONTOS: 0
};

const player2 = {
    NOME: "Luigi",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0
};

async function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

function getRandomBlock() {
    const random = Math.random();
    let result

       if (random < 0.33) {
        return "RETA";
    }

    if (random < 0.66) {
        return "CURVA";
    }

    return "CONFRONTO";
}

async function logRollResult(characterName, block, diceResult, attribute) {
    console.log(`${characterName} 🎲 rolou um dado de ${block} e tirou ${diceResult} (atributo: ${attribute})`);
}

async   function playRaceEngine(character1, character2) {
    for (let round = 1; round <= 5; round++) {
        console.log(`🏁 Rodada ${round}`);  

        //sortear bloco
        let block = await getRandomBlock();
        console.log(`Bloco sorteado: ${block}`);

        const diceresult1 = await rollDice();
        const diceresult2 = await rollDice();

        let totalTestSkill1 = 0;
        let totalTestSkill2 = 0;

        if (block === "RETA") {
            totalTestSkill1 = diceresult1 + character1.VELOCIDADE;
            totalTestSkill2 = diceresult2 + character2.VELOCIDADE;

            await logRollResult(character1.NOME, block, diceresult1, character1.VELOCIDADE);
            await logRollResult(character2.NOME, block, diceresult2, character2.VELOCIDADE);
        } else if (block === "CURVA") {
            totalTestSkill1 = diceresult1 + character1.MANOBRABILIDADE;
            totalTestSkill2 = diceresult2 + character2.MANOBRABILIDADE;

            await logRollResult(character1.NOME, "MANOBRABILIDADE", diceresult1, character1.MANOBRABILIDADE);
            await logRollResult(character2.NOME, "MANOBRABILIDADE", diceresult2, character2.MANOBRABILIDADE);
        } else {
            totalTestSkill1 = diceresult1 + character1.PODER;
            totalTestSkill2 = diceresult2 + character2.PODER;

            await logRollResult(character1.NOME, block, diceresult1, character1.PODER);
            await logRollResult(character2.NOME, block, diceresult2, character2.PODER);

            console.log(`${character1.NOME} confrontou com ${character2.NOME}! 🥊`);

            if (totalTestSkill1 > totalTestSkill2 && character2.PONTOS > 0) {
                console.log(`${character1.NOME} venceu o confronto e ${character2.NOME} perdeu um ponto! 🐢`);
                character2.PONTOS--;
            } else if (totalTestSkill2 > totalTestSkill1 && character1.PONTOS > 0) {
                console.log(`${character2.NOME} venceu o confronto e ${character1.NOME} perdeu um ponto! 🐢`);
                character1.PONTOS--;
            } else {
                console.log("Confronto empatado! Nenhum ponto foi perdido");
            }
        }

        if (totalTestSkill1 > totalTestSkill2) {
            console.log(`${character1.NOME} marcou um ponto!`);
            character1.PONTOS += 1;
        } else if (totalTestSkill2 > totalTestSkill1) {
            console.log(`${character2.NOME} marcou um ponto!`);
            character2.PONTOS += 1;
        } else {
            console.log("Empate na rodada. Nenhum ponto marcado.");
        }

        console.log("______________________________________");
    }

    if (character1.PONTOS > character2.PONTOS) {
        console.log(`${character1.NOME} é o vencedor da corrida! 🏆`);
    } else if (character2.PONTOS > character1.PONTOS) {
        console.log(`${character2.NOME} é o vencedor da corrida! 🏆`);
    } else {
        console.log("A corrida terminou empatada! 🤝");
    }
}

async function playerWinner(character1, character2) {
    if (character1.PONTOS > character2.PONTOS) {
        return character1.NOME;
    }

    if (character2.PONTOS > character1.PONTOS) {
        return character2.NOME;
    }

    return null;
}

(async function main() {
    console.log(`🏁🚨 Corrida entre ${player1.NOME} e ${player2.NOME} começando ...\n`);

    await playRaceEngine(player1, player2);
    const winner = await playerWinner(player1, player2);

    if (winner) {
        console.log(`Vencedor final: ${winner}`);
    } else {
        console.log("A corrida terminou empatada! 🤝");
    }
})();




