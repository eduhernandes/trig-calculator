# Razões Trigonométricas

<div align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</div>

Aplicativo web interativo para explorar as funções trigonométricas seno, cosseno e tangente em um triângulo retângulo.

<div align="center">
  <img width="900" src="https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80" alt="Capa visual do projeto com triângulo e cálculos matemáticos" />
</div>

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
├── requisitos.md
├── plano-melhorias.md
└──
```

## Documentação do projeto

A documentação funcional e de escopo do projeto está disponível em:

- [requisitos.md](requisitos.md)
- [plano-melhorias.md](plano-melhorias.md)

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

## Roadmap

### Implementado
- edição dos três lados do triângulo
- recalculo em tempo real
- fórmulas e explicação passo a passo
- destaque visual dos lados e do ângulo
- legenda visual do triângulo
- reset e tema claro/escuro
- responsividade

### Próximas melhorias
- comparação entre ângulos
- modo de apresentação/foco em aula
- refinamento de validações e feedback visual
- exportação de imagem e recursos extras

## Como contribuir

Contribuições são bem-vindas! Para colaborar com o projeto:

1. Faça um fork do repositório.
2. Crie uma branch para sua melhoria:
   ```bash
   git checkout -b feature/nova-melhoria
   ```
3. Faça suas alterações e teste localmente.
4. Verifique se a lógica continua funcionando com o carregamento do projeto.
5. Envie um pull request com uma descrição clara do que foi melhorado.

### Sugestões de contribuição
- melhorar a visualização do triângulo
- adicionar novos modos de ensino
- ajustar acessibilidade e UX/UI
- incluir comparações entre ângulos e situações didáticas

## Observações

Este projeto foi pensado como ferramenta educacional e visual. A ideia é facilitar a compreensão das relações entre ângulo e lados de um triângulo retângulo.

## Licença

Este projeto é disponibilizado para fins educacionais e estudo.
