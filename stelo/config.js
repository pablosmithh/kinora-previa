/* STELO — o ÚNICO lugar para trocar o link de pagamento e o preço.
   checkout: Payment Link do Stripe (https://buy.stripe.com/...). Vazio = o botão avisa que a loja abre em breve.
             A página junta ?client_reference_id=<cor> ao link, para o senhor ver no Stripe qual cor foi comprada.
   preco:    PREÇO APROVADO pelo senhor (14/12/2026). CHF para Suíça/Liechtenstein, EUR para o resto. */
window.STELO = {
  checkout: "https://buy.stripe.com/14A9AS7UOfPK7T4aLI1Jm09",
  preco: { CHF: 39, EUR: 39 }
};
