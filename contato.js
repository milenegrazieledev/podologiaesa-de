document.getElementById("formContato").addEventListener("submit", function(e) {
  e.preventDefault(); // impede envio padrão

  // Pega os valores
  let nome = document.getElementById("nome").value.trim();
  let email = document.getElementById("email").value.trim();
  let mensagem = document.getElementById("mensagem").value.trim();
  let msgRetorno = document.getElementById("msgRetorno");

  // Validação simples
  if (nome === "" || email === "" || mensagem === "") {
    msgRetorno.style.color = "red";
    msgRetorno.textContent = "Por favor, preencha todos os campos.";
    return;
  }

  // Envio padrão via WhatsApp
  let numero = "5519993876342"; 
  let texto = `Olá, meu nome é ${nome}. Meu e-mail é ${email}. Mensagem: ${mensagem}`;
  let url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank");

  msgRetorno.style.color = "green";
  msgRetorno.textContent = "Mensagem pronta para envio no WhatsApp!";
});



