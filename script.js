const story = {
    inicio: {
        title: "A fuga de Azkaban.",
        text: "Após Sirius sair da cela no 3° andar, ele tem dois caminhos.",
        img: "azkaban.jpg",
        choices: [
            { text: "Ir para a direita e tentar passar despercebido pelos dementadores.", next: "terreo" },
            { text: "Pular da janela do 3° andar direto para o mar.", next: "mar" },
        ]
    },
    terreo: {
        title: "Térreo da Prisão.",
        text: "O diretor da prisão está ali. Sirius corre e pula no mar.",
        img: "terreo.jpg",
        choices: [
            { text: "Nadar até a margem.", next: "praia" },
        ]
    },
    mar: {
        title: "Mar.",
        text: "O mar está agitado e batendo.",
        img: "prisao2.jpg",
        choices: [
            { text: "Nadar até a margem.", next: "praia" },
        ]
    },
    praia: {
        title: "Atrás de Harry.",
        text: "Sirius sai da praia e vai para a rua dos Alfeneiros, onde vê Harry, mas o assusta, então precisa ir para outro lugar.",
        img: "praia.jpg",
        choices: [
            { text: "Ir para Hogwarts", next: "casa" },
            { text: "Se esconder no dormitório da Grifinória", next: "dormitorio" }
        ]
    },
    casa: {
        title: "O esconderijo de Sirius.",
        text: "Sirius chega na casa e deita para descansar. No dia seguinte, levanta e vai andar por Hogwarts.",
        img: "hogwarts.jpg",
        choices: [
            { text: "Ir no dormitório da Grifinória atrás do Mapa do Maroto.", next: "dormitorio" },
            { text: "Aula de Trato das Criaturas Mágicas.", next: "aula" }
        ]
    },
    dormitorio: {
        title: "O Mapa do Maroto.",
        text: "Sirius procura ao máximo, mas não consegue achar o mapa. Porém, descobre onde Pettigrew se esconde.",
        img: "dormitorio.jpg",
        choices: [
            { text: "Ir atrás do Rony.", next: "hagrid" },
        ]
    },
    aula: {
        title: "Trato das Criaturas Mágicas",
        text: "Sirius fica observando os alunos saírem da aula. Após Harry, Hermione e Rony se afastarem da turma, Sirius puxa o Rony para a Casa dos Gritos.",
        img: "aula.jpg",
        choices: [
            { text: "Tentar tirar o Pettigrew da mão do Rony e segurá-lo.", next: "grito" },
        ]
    },
    hagrid: {
        title: "Casa dos Gritos.",
        text: "Sirius pega o Rony para conseguir até ao Pettigrew.",
        img: "gritos.jpg",
        choices: [
            { text: "Conseguir contar as coisas para o Harry sobre o Pettigrew.", next: "verdade" },
            { text: "Ser segurado pelo Lupin.", next: "tentativa" }
        ]
    },
    verdade: {
        title: "Finalmente a verdade.",
        text: "Sirius conta a verdade para o Harry e acaba o problema.",
        img: "verdade.jpg",
        choices: [
            { text: "Reiniciar.", next: "inicio" }
        ]
    },
    tentativa: {
        title: "Final não esperado.",
        text: "Pettigrew foge e Sirius não prova sua inocência.",
       img: "errado.jpg",
        choices: [
            { text: "Reiniciar.", next: "inicio" }
        ]
    }
};

function showScene(key) {
    const scene = story[key];
    $("#title").text(scene.title);
    $("#text").text(scene.text);

    if (scene.img) {
        $("#scene-img").attr("src", scene.img).show();
    } else {
        $("#scene-img").hide();
    }

    $(".choices").empty();
    scene.choices.forEach(choice => {
        const btn = $('<button>').text(choice.text);
        btn.on("click", () => showScene(choice.next));
        $(".choices").append(btn);
    });
}

$(document).ready(() => {
    showScene("inicio");
});