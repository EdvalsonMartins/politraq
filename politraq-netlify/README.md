# PolitraQ

Transparência política para o eleitor brasileiro.  
Dados ao vivo via API pública da Câmara dos Deputados.

## Estrutura

```
politraq-netlify/
├── netlify/
│   └── functions/
│       └── camara.js     ← proxy serverless (resolve CORS)
├── public/
│   └── index.html        ← app completo
└── netlify.toml          ← configuração de build e redirects
```

## Deploy no Netlify (2 minutos)

### Opção 1 — Arrastar e soltar (mais fácil)
1. Acesse [app.netlify.com](https://app.netlify.com)
2. Na home, arraste a pasta `politraq-netlify` inteira para a área de drop
3. Pronto — URL pública gerada na hora

> ⚠️ O drag-and-drop não executa as Netlify Functions.  
> Para o proxy funcionar, use a Opção 2.

### Opção 2 — Via GitHub (recomendado)
1. Suba a pasta `politraq-netlify` num repositório GitHub
2. No Netlify: **Add new site → Import an existing project**
3. Conecte o repositório
4. Build settings:
   - **Publish directory:** `public`
   - **Functions directory:** `netlify/functions`
5. Clique **Deploy site**

### Opção 3 — Netlify CLI
```bash
npm i -g netlify-cli
cd politraq-netlify
netlify deploy --prod
```

## Como funciona o proxy

Em produção, as chamadas à API da Câmara passam por `/.netlify/functions/camara`.  
Em desenvolvimento local (arquivo aberto direto no browser), chama a API da Câmara diretamente.

Isso resolve:
- **CORS** — o browser não faz chamada cross-origin diretamente
- **Cache** — respostas cacheadas por 5 minutos
- **Controle** — ponto único para futura autenticação e rate limit

## Próximos passos

- [ ] PWA — instalar no celular como app
- [ ] Integrar API do Senado
- [ ] Integrar TSE (candidaturas, patrimônio, doadores)
- [ ] Camada de curadoria: promessas vs. realidade
- [ ] Score de consistência calculado automaticamente
- [ ] Gemini API para análise em linguagem natural
- [ ] Relatórios pagos em PDF
- [ ] Play Store via TWA

## Fontes de dados

- **Câmara:** https://dadosabertos.camara.leg.br  
- **Senado:** https://legis.senado.leg.br/dadosabertos  
- **TSE:** https://dadosabertos.tse.jus.br
