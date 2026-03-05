// =============================
// CADASTRAR PET
// =============================
function cadastrarPet(){

let nome = document.getElementById("nome").value;
let especie = document.getElementById("especie").value;
let data = document.getElementById("data").value;

// sexo
let sexoSelecionado = document.querySelector('input[name="sexo"]:checked');
let sexo = sexoSelecionado ? sexoSelecionado.value : "Não informado";

// serviços
let servicos = [];
let checkboxes = document.querySelectorAll(".serv:checked");

checkboxes.forEach(function(item){
servicos.push(item.value);
});

// objeto pet
let pet = {
nome: nome,
especie: especie,
sexo: sexo,
servicos: servicos,
data: data
};

// pegar lista existente
let listaPets = JSON.parse(localStorage.getItem("listaPets")) || [];

// adicionar pet
listaPets.push(pet);

// salvar lista
localStorage.setItem("listaPets", JSON.stringify(listaPets));

// salvar último pet
localStorage.setItem("ultimoPet", JSON.stringify(pet));

// ir para comprovante
window.location.href = "comprovante.html";
}


// =============================
// MOSTRAR COMPROVANTE
// =============================
function mostrarComprovante(){

let pet = JSON.parse(localStorage.getItem("ultimoPet"));

if(!pet) return;

let area = document.getElementById("resultado");

area.innerHTML = `
<div class="comprovante">

<h3 class="titulo-comprovante">Comprovante de Cadastro</h3>

<hr>

<p><strong>Nome:</strong> ${pet.nome}</p>
<p><strong>Espécie:</strong> ${pet.especie}</p>
<p><strong>Sexo:</strong> ${pet.sexo}</p>
<p><strong>Serviços:</strong> ${pet.servicos.join(", ")}</p>
<p><strong>Data:</strong> ${pet.data}</p>

<button onclick="window.print()" class="botao-imprimir">
Imprimir Comprovante
</button>

</div>
`;
}


// =============================
// MOSTRAR LISTA DE PETS
// =============================
function mostrarPets(){

let listaPets = JSON.parse(localStorage.getItem("listaPets")) || [];

let tabela = document.getElementById("tabelaPets");

if(!tabela) return;

tabela.innerHTML = "";

listaPets.forEach(function(pet){

let linha = `
<tr>
<td>${pet.nome}</td>
<td>${pet.especie}</td>
<td>${pet.sexo}</td>
<td>${pet.servicos.join(", ")}</td>
<td>${pet.data}</td>
</tr>
`;

tabela.innerHTML += linha;

});

}