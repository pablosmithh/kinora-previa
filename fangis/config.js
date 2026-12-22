/* FANGIS — o ÚNICO lugar para trocar o link de pagamento, o preço e o bicho de luz.
   checkout: Payment Link do Stripe (https://buy.stripe.com/...). VAZIO de propósito (20/12/2026): o senhor cria o link
             e o produto no Stripe depois de aprovar. Vazio = o botão mostra o aviso "o shop abre em breve".
             A página junta ?client_reference_id=fangis-<motiv>&locale=de ao link.
   preco:    CHF 39 pedido pelo senhor (20/12/2026). EUR 39 é PROPOSTA, igual à STELO: confirmar.
   motiv:    "hoernchen" = o que o fornecedor do link mostra (esquilo entre buracos de luz).
             "koi" = peixes num lago de luz: SÓ se o senhor trocar para um fornecedor da versão koi
             (pata de gato); muda o bicho de luz da página e as frases marcadas com data-m. */
window.FANGIS = {
  checkout: "https://fgtkq0-6b.myshopify.com/cart/56479075041621:1",
  preco: { CHF: 34, EUR: 34 },
  motiv: "hoernchen"
};
