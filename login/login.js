const formulario = document.querySelector('form');

formulario.addEventListener('submit', function (event) {

    event.preventDefault();

    const usuarioDigitado = document.getElementById('usuario').value.trim();
    const senhaDigitada = document.getElementById('senha').value.trim();

    if (usuarioDigitado.includes("@gmail.com") || usuarioDigitado.includes("@hotmail.com") || usuarioDigitado.includes("@outlook.com")) {

    } else {
        alert("E-mail inválido!");
        return;
    }

    if (senhaDigitada.length < 8) {
        alert("A senha deve ter no mínimo 8 caracteres.");
        return;
    }

    abrirLogin()

});


function abrirLogin() {

    window.location.href = "../formulario/formulario.html";

}