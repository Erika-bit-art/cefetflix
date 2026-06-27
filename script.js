const urlFilmes = "https://rafaelescalfoni.github.io/desenv_web/filmes.json";

const getClassificacaoClass = (idade) => {
    if (idade <= 14) return "livre"; 
    if (idade < 18) return "anos_16";
    return "anos_18";
};

const gerarEstrelas = (opinioes) => {
    if (opinioes.length === 0) return "Sem avaliação";
    const media = opinioes.reduce((acc, op) => acc + op.rating, 0) / opinioes.length;
    return "★".repeat(Math.round(media)) + "☆".repeat(5 - Math.round(media));
};

const carregarCatalogo = () => {
    fetch(urlFilmes)
        .then(resposta => resposta.json())
        .then(filmes => {
            const catalogo = document.querySelector(".catalogo");
            catalogo.innerHTML = ""; 


        filmes.forEach(filme => {
            const divFilme = document.createElement("div");
            divFilme.className = "filme";

            divFilme.innerHTML = `
                <div class="filme_header">
                    <img src="${filme.figura}" alt="${filme.titulo}" class="filme_poster">
                    <div class="filme_nome">
                        <h3>${filme.titulo}</h3>
                        <ul>${filme.generos.map(g => `<li>${g}</li>`).join('')}</ul>
                        <p>${filme.elenco.join(", ")}</p>
                    </div>
                    <div class="filme_info">
                        <div class="filme_classificacao ${getClassificacaoClass(filme.classificacao)}">${filme.classificacao}</div>
                        <div class="filme_pontuacao">${gerarEstrelas(filme.opinioes)}</div>
                    </div>
                </div>
                <p class="filme_descricao">${filme.resumo}</p>
                <h4 class="filme_similares">Títulos Similares</h4>
                <ul class="filme_posters_similares">
                    ${filme.titulosSemelhantes.map(id => `<li><img src="https://rafaelescalfoni.github.io/desenv_web/img/breakingBad.png" alt="ID: ${id}"></li>`).join('')}
                </ul>
            `;
            catalogo.appendChild(divFilme);
        });
        })
        .catch(erro => console.error("Erro ao carregar filmes:", erro));
};

carregarCatalogo();