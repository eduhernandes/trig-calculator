# Razões Trigonométricas

Aplicativo web interativo para explorar as funções trigonométricas seno, cosseno e tangente em um triângulo retângulo.

## Visão geral

Este projeto foi desenvolvido com HTML5, CSS3 e JavaScript puro, com foco em UX/UI clara, responsividade e visualização dinâmica do triângulo.

O usuário pode:
- ajustar o ângulo θ
- alterar a hipotenusa e os catetos
- visualizar o triângulo retângulo em tempo real
- observar as fórmulas e os cálculos de seno, cosseno e tangente
- entender cada razão trigonométrica com explicação passo a passo

## Funcionalidades

- Triângulo retângulo em SVG dinâmico
- Ajuste do ângulo por slider
- Campos numéricos para hipotenusa, cateto oposto e cateto adjacente
- Cálculo em tempo real das razões trigonométricas
- Conversão de graus para radianos
- Explicação didática das fórmulas
- Layout responsivo para desktop e mobile
- Modo claro e escuro
- Botão de reset

## Fórmulas principais

- sen(θ) = cateto oposto / hipotenusa
- cos(θ) = cateto adjacente / hipotenusa
- tan(θ) = cateto oposto / cateto adjacente

## Conversão de graus para radianos

O JavaScript usa a convenção nativa de radianos para funções trigonométricas:

```js
const radianos = (graus * Math.PI) / 180;
```

## Estrutura do projeto

```text
trig-calculator/
├── index.html
├── styles.css
├── script.js
├── README.md
├── plano-melhorias.md
└──
```

## Como executar

### Opção 1: abrir diretamente
Basta abrir o arquivo `index.html` no navegador.

### Opção 2: servidor local
No terminal, dentro da pasta do projeto, execute:

```bash
python -m http.server 8000
```

Depois acesse:

```text
http://localhost:8000
```

## Requisitos

- Navegador moderno
- Sem dependências externas obrigatórias
- Caso use a fonte do Google Fonts, a conexão com a internet será necessária para carregar a tipografia

## Tecnologias utilizadas

- HTML5
- CSS3
- Vanilla JavaScript
- SVG para a representação gráfica

## Observações

Este projeto foi pensado como ferramenta educacional e visual. A ideia é facilitar a compreensão das relações entre ângulo e lados de um triângulo retângulo.

## Melhorias futuras

O roadmap do projeto está documentado em:

- [plano-melhorias.md](plano-melhorias.md)

Entre as próximas melhorias previstas estão:
- comparação entre ângulos
- modo de apresentação
- refinamento de validações e feedback visual
- exportação e recursos extras de aula

## Licença

Este projeto é disponibilizado para fins educacionais e estudo.
