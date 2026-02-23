const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("email");
  const senha = document.getElementById("senha");

  const emailError = document.getElementById("emailError");
  const senhaError = document.getElementById("senhaError");

  // limpa erros antigos
  emailError.style.display = "none";
  senhaError.style.display = "none";
  email.classList.remove("input-error");
  senha.classList.remove("input-error");

  let temErro = false;

  if (!email.value.trim()) {
    emailError.textContent = "Preencha o email";
    emailError.style.display = "block";
    temErro = true;

    email.classList.add("input-error");
  }

  if (senha.value.length < 6) {
    senhaError.textContent = "Senha precisa ter no mínimo 6 caracteres";
    senhaError.style.display = "block";
    temErro = true;

    senha.classList.add("input-error");
  }

  if (temErro) return;

  console.log("Email:", email.value);
  console.log("Senha:", senha.value);
});