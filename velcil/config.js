/* VELCIL — o ÚNICO lugar para trocar o link de pagamento, o preço e o aviso de entrega.
   checkout, checkout2, checkout3: Payment Links do Stripe (1, 2 e 3 kits). Vazio = o botão avisa que a loja abre em breve.
     Página de retorno no Stripe: https://kinorastudio.ch/velcil/?ok=1&v=<valor sem centavos: 30, 50 ou 70>
   preco: APROVADO pelo senhor em 21/12/2026 (Payment Links criados). CHF: Suíça e Liechtenstein.
   es: ESPANHA, em euros (links próprios, envio só para a Espanha). Retorno: ?ok=1&v=<30|50|70>&m=EUR&lang=es
   natal: true mostra "o pedido de agora chega depois do Natal". Trocar para false em 27/12.
   prazo: preencher com o prazo REAL confirmado (ex.: "10–15"); vazio = a página não fala em dias. */
window.VELCIL = {
  checkout: "https://buy.stripe.com/eVqeVc0smdHC1uGg621Jm0d",
  checkout2: "https://buy.stripe.com/aFa3cucb44721uG3jg1Jm0e",
  checkout3: "https://buy.stripe.com/5kQfZg3Ey9rmc9kdXU1Jm0f",
  preco: { 1: 29.90, 2: 49.90, 3: 69.90 },
  es: {
    checkout: "https://buy.stripe.com/bJe6oGa2Wavqddo3jg1Jm0g",
    checkout2: "https://buy.stripe.com/6oUbJ0b70gTOehsdXU1Jm0h",
    checkout3: "https://buy.stripe.com/5kQ5kCb70gTO4GS2fc1Jm0i",
    preco: { 1: 29.90, 2: 49.90, 3: 69.90 }
  },
  natal: true,
  prazo: ""
};
