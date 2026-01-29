
function verificar() {

    const valor = document.getElementById("ternario").value;
    (valor === "1") ? alert("o número digitado é 1") :
        alert("número igual a 2");
}
function checar() {
    const valor = document.getElementById("if").value;
    if(valor === "sim")
        alert("Você possui maioridade no Brasil");
else
    alert("Você não possui maioridade no Brasil");
}

function pesquisar(){

    const nome=document.getElementById('nome').value;
    const img = document.getElementById('imagem');
    
    if(nome === "digimon" || nome === "digimon"){
        img.setAttribute("src", "img/digimon.png");
    }
    else if(nome ==="dragon ball" || nome === "dragon Ball"||nome == "Dragon ball"){
        img.setAttribute('src', img/dragonballgt.png);
    }
    else if (nome === "google"){
        window.location.href = 'https://www.google.com.br'
    }
    else{
        img.setAttribute('src', 'img/duvida.png');
    }
}

