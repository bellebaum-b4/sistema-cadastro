console.log("Sistema de cadastro iniciado.");
const formulario = document.querySelector("form");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.querySelector("#nome").value;
    const email = document.querySelector("#email").value;

    if (nome === "" || email === "") {
        alert("Preencha todos os campos!");
        return;
    }

    alert("Cadastro realizado com sucesso!");
});