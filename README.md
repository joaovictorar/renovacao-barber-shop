# Renovação Barber Shop - Site Atualizado

Atualizações feitas:

- Fachada/logo adicionada no Hero.
- Nova seção "Equipe".
- Adicionados os barbeiros:
  - Paulo Renovação: https://www.instagram.com/paulorenovacao_/
  - Eltin dos Cortes: https://www.instagram.com/eltin_dos_cortes/
- Botões de agendamento preparados para Calendly.
- WhatsApp mantido como contato/dúvidas.
- Projeto separado em HTML, CSS e JavaScript.

## Estrutura

```text
index.html
assets/
  css/
    style.css
  js/
    script.js
  img/
    fachada-renovacao.png
```

## Como configurar o Calendly depois

Abra:

```text
assets/js/script.js
```

Troque os links em:

```js
const CALENDLY_LINKS = {
  geral: "https://calendly.com/SEU-USUARIO/agendamento",
  corte: "https://calendly.com/SEU-USUARIO/corte-masculino",
  barba: "https://calendly.com/SEU-USUARIO/barba",
  combo: "https://calendly.com/SEU-USUARIO/corte-barba",
  degrade: "https://calendly.com/SEU-USUARIO/degrade",
  pigmentacao: "https://calendly.com/SEU-USUARIO/pigmentacao",
  sobrancelha: "https://calendly.com/SEU-USUARIO/sobrancelha",
};
```
