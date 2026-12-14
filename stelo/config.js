/* STELO — o ÚNICO lugar para trocar o link de pagamento e o preço.
   checkout: Payment Link do Stripe (https://buy.stripe.com/...). Vazio = o botão avisa que a loja abre em breve.
             A página junta ?client_reference_id=<cor> ao link, para o senhor ver no Stripe qual cor foi comprada.
   preco:    PREÇO APROVADO pelo senhor (14/12/2026). CHF para Suíça/Liechtenstein, EUR para o resto. */
window.STELO = {
  checkout: "https://buy.stripe.com/14A9AS7UOfPK7T4aLI1Jm09",
  preco: { CHF: 39, EUR: 39 },
  /* kits: PREÇO APROVADO pelo senhor (14/12; se não vender, ideia dele: 35 / 60 / 85). checkout2/checkout3 = Payment Links dos kits; vazio = aviso. */
  pacotes: { 2: { CHF: 69, EUR: 69 }, 3: { CHF: 95, EUR: 95 } },
  checkout2: "https://buy.stripe.com/aFa3cu0sm7je7T45ro1Jm0a",
  checkout3: "https://buy.stripe.com/4gMbJ05MG1YU7T4cTQ1Jm0b"
};
