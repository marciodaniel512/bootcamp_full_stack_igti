window.addEventListener('load', start);

function start(){
    console.log('Aula 04');
    console.log('Página totalmente carregada');

    var input = document.querySelector('input#id_nome');
    input.addEventListener('keyup', contarTamanho)
}

function contarTamanho(event){
    var contador = event.target.value;

    var span = document.querySelector('span#id_tamanho');
    span.textContent = contador.length;
}