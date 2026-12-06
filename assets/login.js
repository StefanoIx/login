console.log("hello, World!!!");

const usuario = "admin";
const senha = "1234";

const formulario = document.querySelector(".login-form");
const mensagem = document.querySelector(".login-mensagem");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();


    const USUARIO = formulario.elements.username.value;
    const SENHA = formulario.elements.password.value;

    if (usuario == USUARIO && senha == SENHA){
         mensagem.textContent = "Login successful!";
    } else {
        mensagem.textContent = "Wrong username or password.";
    }

});