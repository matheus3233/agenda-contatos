const form = document.getElementById("form-contato");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    adicionarContato();
});

function adicionarContato() {
    const inputNome = document.getElementById("nome-contato");
    const inputTelefone = document.getElementById("telefone-contato");
    const tbody = document.querySelector("tbody");

    const tr = document.createElement("tr");

    const tdNome = document.createElement("td");
    tdNome.textContent = inputNome.value;

    const tdTelefone = document.createElement("td");
    tdTelefone.textContent = inputTelefone.value;

    tr.appendChild(tdNome);
    tr.appendChild(tdTelefone);

    tbody.appendChild(tr);

    inputNome.value = "";
    inputTelefone.value = "";
}
