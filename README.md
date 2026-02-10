# Mentor de LinkedIn

Landing page e analisador de perfil/currículo com dois módulos:

- **Free**: pontuação básica de encontrabilidade, pontos fortes/fracos e sugestões de palavras-chave.
- **Pró**: recomendações avançadas de headline, seção Sobre, experiências e plano de ação.

## Como executar

Como o projeto é estático, basta abrir `index.html` no navegador ou servir localmente:

```bash
python3 -m http.server 4173
```

Depois acesse `http://localhost:4173`.

## Integração com Stripe

O botão **Ativar versão Pró** redireciona para um **Stripe Payment Link** (configurado em `app.js` na constante `stripePaymentLink`).

Para produção:

1. Crie um produto/assinatura no Stripe.
2. Gere o Payment Link.
3. Substitua o valor de `stripePaymentLink` pelo link real.
4. (Opcional) implemente webhook/backend para ativar plano Pró por usuário autenticado.

## Observações

- O upload de PDF é aceito como sinal para análise, mas a versão atual não faz extração de texto nativa.
- Para teste visual do plano Pró sem pagamento, use `?pro=1` na URL.
