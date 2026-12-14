/* Lumen Domini — o ÚNICO lugar para trocar o link de pagamento, o preço e o filme.
   RASCUNHO (13/12/2026): nada disto está publicado.

   checkout: cole aqui o Payment Link do Stripe (https://buy.stripe.com/...).
             Vazio = o botão não leva a lugar nenhum e a página mostra "link ainda não ativo".
             Use primeiro o link de MODO DE TESTE (https://buy.stripe.com/test_...) e só troque
             pelo real com o ok do senhor.
   preco:    PREÇO PROPOSTO (decisão do senhor pendente). CHF para Suíça/Liechtenstein, EUR para o resto.
   video:    caminho do filme 9:16 dentro desta pasta; vazio = a seção do filme fica escondida. */
window.LD = {
  checkout: "https://buy.stripe.com/eVq5kCejc472flwdXU1Jm08",
  preco: { CHF: 49, EUR: 49 },
  video: "video/lumen-domini-filme-v3.mp4"   /* 14/12: filme do anúncio sem texto */
};
