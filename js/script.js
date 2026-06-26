document.addEventListener("DOMContentLoaded", function () {

    const img = document.getElementById("imagem-codigo");
    if (img) {
        img.addEventListener("click", function () {
            alert("Apaguei o banco de dados sem backup...");
        });
    }

    const itemAlocacao = document.getElementById("item-alocacao");
    const itemBanco = document.getElementById("item-banco");
    const itemArquitetura = document.getElementById("item-arquitetura");
    const caixaTexto = document.getElementById("caixa-texto");

    if (caixaTexto) {
        if (itemAlocacao) {
            itemAlocacao.addEventListener("click", function () {
                caixaTexto.innerText = "Criação de diagramas de Entidade-Relacionamento e modelos conceituais, lógicos e físicos.";
            });
        }
        if (itemBanco) {
            itemBanco.addEventListener("click", function () {
                caixaTexto.innerText = "Linguagem utilizada para criar, consultar, alterar e excluir dados em bancos de dados relacionais.";
            });
        }
        if (itemArquitetura) {
            itemArquitetura.addEventListener("click", function () {
                caixaTexto.innerText = "Rotinas armazenadas no banco para automatizar operações e reutilizar código.";
            });
        }
    }

    const formulario = document.getElementById("meu-formulario");
    if (formulario) {
        formulario.addEventListener("submit", function (evento) {
            evento.preventDefault(); 

            const nome = document.getElementById("nome").value;
            const mensagem = document.getElementById("mensagem").value;

            if (nome === "" || mensagem === "") {
                alert("Por favor, preencha todos os campos do formulário!");
            } else {
                alert("Obrigado, " + nome + "! Sua mensagem foi enviada com sucesso.");
                formulario.reset(); 
            }
        });
    }

});

    const img = document.getElementById("imagem-campus");
    if (img) {
        img.addEventListener("click", function () {
            alert("estudamos aqui no campus de Catanduva!");
        });
    }
