const form = document.getElementById('form-contatos');
const contatos = [];
let linhas = '';

form.addEventListener('submit', function(e) {
    e.preventDefault();

    adicionaLinha();
    atualizaTabela();
    atualizaContatos();
    calculaContatos();
});

function adicionaLinha() {
    const inputNomeContato = document.getElementById('nome-contato');
    const inputNumeroContato = document.getElementById('numero-contato');

    if (contatos.includes(inputNomeContato.value)) {
        alert(`O contato ${inputNomeContato.value} já foi salvo!`);
    } else {
        contatos.push(inputNomeContato.value);
    
        let linha = '<tr>';
        linha += `<td>${inputNomeContato.value}</td>`;
        linha += `<td>${inputNumeroContato.value}</td>`;
        linha += '</tr>';
    
        linhas += linha;
    }


    inputNomeContato.value = '';
    inputNumeroContato.value = '';
}

function atualizaTabela() {
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = linhas;
}

function atualizaContatos() {
    const totalContatos = calculaContatos();

    document.getElementById('total-contatos').innerHTML = totalContatos;
}

function calculaContatos() {
    let somaContatos = 0

    for(let i = 0; i < contatos; i++) {
        somaContatos += contatos[i];
    }

    return somaContatos + contatos.length;
}