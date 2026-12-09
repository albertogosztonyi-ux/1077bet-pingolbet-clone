# Clone responsivo — 1077BET

Front-end estático baseado na estrutura da home fornecida como referência, reconstruído com a marca 1077BET e assets locais.

## Publicar

1. Envie `index.html` e a pasta `assets/` para o mesmo diretório público do servidor.
2. Mantenha a estrutura de pastas. Não é necessário Node.js, npm, PHP, banco de dados ou build.
3. Antes de publicar, edite `assets/config.js` e aponte cada rota para o destino real da plataforma.

Para testar localmente:

```bash
python -m http.server 8765
```

Abra `http://localhost:8765/`.

## Integração

`assets/config.js` centraliza o domínio e todos os caminhos. O padrão usa `https://1077bet.com`; o lobby de jogos aponta para `/hall/`. As demais rotas estão na home até serem substituídas pelos endereços definitivos de cadastro, esportes, promoções, VIP, depósito e suporte.

Os cards de jogos levam ao lobby configurado. Não há cópia de login, PIX, wallet, provedor de jogos, telemetria ou backend da página de referência.

## Conteúdo de demonstração

- `assets/app.js`: valores de ganhos, partidas e apostas recentes são dados estáticos para compor o layout. A seção de apostas está identificada como **Demonstração**.
- Substitua esses arrays por feeds reais antes de usar os dados em produção.
- Os banners usam arte da 1077BET; as capas de jogos foram baixadas da referência e estão em `assets/img/`.

## Arquivos

- `index.html`: estrutura da página, cabeçalho, sidebar, vitrines, FAQ, rodapé e navegação mobile.
- `assets/styles.css`: tema e breakpoints para desktop, tablet e celular.
- `assets/app.js`: renderização dos cards e interações.
- `assets/assets.js`: catálogo local de imagens.
- `assets/config.js`: domínio e rotas editáveis.
- `assets/fonts/`: fonte local.
- `previews/`: capturas de validação, não necessárias para publicação.

## Verificado

- Desktop: 1440 × 900.
- Mobile: 390 × 844.
- Sem overflow horizontal, imagens quebradas ou erros de JavaScript na varredura completa.
- Testados: menu mobile, busca, carrossel, trilho horizontal, abas de ganhos e FAQ.
- Acessibilidade por teclado: menu com foco contido e retorno ao acionador; slides ocultos fora do fluxo de foco; carrossel pausado por teclado, mouse ou toque.
- Revisão independente de código concluída sem bloqueadores.
