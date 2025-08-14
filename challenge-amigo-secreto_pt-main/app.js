let listaAmigos = [];

function exibirLista(){
    let listaNomes = '';

    for (let i=0; i < listaAmigos.length; i++){
        listaNomes += listaAmigos[i] + ', ';
    }

    document.getElementById('listaAmigos').innerHTML = listaNomes; 

}

function adicionarAmigo() {
    let nome = document.getElementById('amigo').value;
    
    if (nome === '') {
        console.log('Por favor, digite um nome');
        alert('nome vazio');
    } else {
        listaAmigos.push(nome);
        console.log(nome);
        console.log(listaAmigos);
        document.getElementById('amigo').value = '';
        document.getElementById('listaAmigos').innerHTML = listaAmigos.map(amigo => `<li>${amigo}</li>`).join('');
        exibirLista();
    }

}

function sortearAmigo() {
    if (listaAmigos.length === 0) {
        document.getElementById('resultado').innerHTML = 'Nenhum nome adicionado para fazer o sorteio!';
    } else {
        let indiceSorteado = Math.floor(Math.random() * listaAmigos.length);
        let amigoSorteado = listaAmigos[indiceSorteado];
        document.getElementById('resultado').innerHTML = `Amigo sorteado: ${amigoSorteado}`;
    }
}
sortearNome(listaAmigos);