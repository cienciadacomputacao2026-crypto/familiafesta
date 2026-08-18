// ==============================
// Família Festa
// Script Principal
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    const accordions = document.querySelectorAll(".accordion");

    accordions.forEach(botao => {

        botao.addEventListener("click", () => {

            const conteudo = botao.nextElementSibling;

            // Fecha os outros cardápios
            accordions.forEach(outro => {

                if (outro !== botao) {

                    outro.classList.remove("ativo");
                    outro.innerHTML = "Ver Cardápio";

                    const outroConteudo = outro.nextElementSibling;

                    outroConteudo.style.maxHeight = null;
                    outroConteudo.style.paddingTop = "0px";
                    outroConteudo.style.paddingBottom = "0px";

                }

            });

            // Alterna o atual
            botao.classList.toggle("ativo");

            if (conteudo.style.maxHeight) {

                conteudo.style.maxHeight = null;
                conteudo.style.paddingTop = "0px";
                conteudo.style.paddingBottom = "0px";

                botao.innerHTML = "Ver Cardápio";

            } else {

                conteudo.style.maxHeight = conteudo.scrollHeight + "px";
                conteudo.style.paddingTop = "20px";
                conteudo.style.paddingBottom = "20px";

                botao.innerHTML = "Ocultar Cardápio";

            }

        });

    });

});
// ==============================
// ANIMAÇÕES AO ROLAR A PÁGINA
// ==============================

const elementos = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
);

function revelarElementos(){

    const alturaTela = window.innerHeight;

    elementos.forEach((elemento)=>{

        const topo = elemento.getBoundingClientRect().top;

        if(topo < alturaTela - 100){

            elemento.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revelarElementos);

window.addEventListener("load", revelarElementos);
// ================================
// BOTÃO ENCOMENDAR
// ================================

const botoes = document.querySelectorAll(".info button");

botoes.forEach((botao)=>{

    botao.addEventListener("click",()=>{

        const produto = botao.parentElement.querySelector("h3").innerText;

        const mensagem =
        `Olá! Gostaria de encomendar o ${produto}.`;

        window.open(
            `https://wa.me/5516988126271?text=${encodeURIComponent(mensagem)}`,
            "_blank"
        );

    });

});

// Carrega avaliações salvas quando abrir a página
function carregarAvaliacoes() {
    const salvas = localStorage.getItem('avaliacoes');
    return salvas ? JSON.parse(salvas) : [];
}

// Salva novas avaliações
function salvarAvaliacao(nome, texto) {
    const lista = carregarAvaliacoes();
    lista.push({ nome, texto });
    localStorage.setItem('avaliacoes', JSON.stringify(lista));
    renderizarAvaliacoes();
}

// Mostra todas na tela
function renderizarAvaliacoes() {
    const container = document.getElementById('listaAvaliacoes');
    const lista = carregarAvaliacoes();
    
    container.innerHTML = '';
    lista.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card-avaliacao';
        card.innerHTML = `
            <div class="estrelas">⭐⭐⭐⭐⭐</div>
            <p>"${item.texto}"</p>
            <h3>${item.nome}</h3>
        `;
        container.appendChild(card);
    });
}

// Ação do botão Enviar
document.getElementById('btnEnviar').addEventListener('click', () => {
    const nome = document.getElementById('nomeAvaliacao').value.trim();
    const texto = document.getElementById('textoAvaliacao').value.trim();

    if (!nome || !texto) {
        alert('Por favor, preencha seu nome e o comentário!');
        return;
    }

    salvarAvaliacao(nome, texto);

    // Limpa os campos depois de enviar
    document.getElementById('nomeAvaliacao').value = '';
    document.getElementById('textoAvaliacao').value = '';

    alert('Avaliação enviada com sucesso! Obrigado(a)!');
});

// Mostra tudo assim que abrir o site
// Mostra todas na tela com botão de excluir
function renderizarAvaliacoes() {
    const container = document.getElementById('listaAvaliacoes');
    const lista = carregarAvaliacoes();
    
    container.innerHTML = '';
    lista.forEach((item, indice) => {
        const card = document.createElement('div');
        card.className = 'card-avaliacao';
        card.innerHTML = `
            <div class="estrelas">⭐⭐⭐⭐⭐</div>
            <p>"${item.texto}"</p>
            <h3>${item.nome}</h3>
            <button onclick="excluirAvaliacao(${indice})" style="margin-top:15px; padding:8px 15px; background:#ff4d4d; color:white; border:none; border-radius:8px; cursor:pointer; font-size:14px;">
                Excluir
            </button>
        `;
        container.appendChild(card);
    });
}

// Função para apagar uma avaliação específica
function excluirAvaliacao(indice) {
    if (confirm('Tem certeza que quer apagar esta avaliação?')) {
        const lista = carregarAvaliacoes();
        lista.splice(indice, 1);
        localStorage.setItem('avaliacoes', JSON.stringify(lista));
        renderizarAvaliacoes();
    }
}