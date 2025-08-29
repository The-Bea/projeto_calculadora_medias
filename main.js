const form = document.getElementById(`form-atividade`);
const imgAprovado = `<img src="./imagens/aprovado.png" alt="Emoji celebrando" />`;
const imgReprovado = `<img src="./imagens/reprovado.png" alt="Emoji decepcionado" />`;
const atividades = [];
const notas = [];
const spanAprovado = `<span class="resultado aprovado">Aprovado</span>`;
const spanReprovado = `<span class="resultado reprovado">Reprovado</span>`;
const notaMinima = parseFloat(prompt(`Digite a nota mínima para aprovação:`));

let linhas = ``;

form.addEventListener(`submit`, function (e) {
    e.preventDefault();

    adicionaLinha();
    atualizaTabela();
    atualizaMediaFinal();
});

function adicionaLinha() {  
    const inputNomeAtividade = document.getElementById(`nome-atividade`);
    const inoutNotaAtividade = document.getElementById(`nota-atividade`);

    if (atividades.includes(inputNomeAtividade.value)) {
        alert(`A atividade: ${inputNomeAtividade.value} já foi inserida`);
    } else {

    atividades.push(inputNomeAtividade.value);
    notas.push(parseFloat(inoutNotaAtividade.value));

    let linha = `<tr>`;
    linha += `<td>${inputNomeAtividade.value}</td>`;
    linha += `<td>${inoutNotaAtividade.value}</td>`;
    linha += `<td>${inoutNotaAtividade.value >= notaMinima ? imgAprovado : imgReprovado }</td>`;
    linha += `</tr>`;

    linhas += linha;

    }

    inputNomeAtividade.value = ``;
    inoutNotaAtividade.value = ``;  
}

function atualizaTabela() {
    const corpoTabela = document.querySelector(`tbody`);
    corpoTabela.innerHTML = linhas;
}

function atualizaMediaFinal() {
    const mediaFinal= calcularMediaFinal();

    document.getElementById(`media-final-valor`).innerHTML = mediaFinal.toFixed(2);
    document.getElementById(`media-final-resultado`).innerHTML = mediaFinal >= notaMinima ? spanAprovado : spanReprovado;

}

function calcularMediaFinal() {
    let SomaDasNotas = 0;
    for (let i = 0; i < notas.length; i++) {
        SomaDasNotas += notas[i];
    }

    return SomaDasNotas / notas.length;


}