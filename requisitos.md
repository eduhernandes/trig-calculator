# Requisitos do Projeto

## 1. Visão Geral
O projeto consiste em um aplicativo web interativo para estudo de razões trigonométricas em triângulos retângulos. A aplicação deve permitir ao usuário visualizar e manipular um triângulo retângulo, ajustar seu ângulo e lados, e observar em tempo real os valores de seno, cosseno e tangente.

## 2. Objetivo
Facilitar a compreensão das relações entre ângulo, lados e razões trigonométricas, oferecendo uma interface visual, dinâmica e intuitiva para estudantes e usuários interessados no tema.

## 3. Público-alvo
- Estudantes do ensino médio e superior
- Professores e instrutores de matemática
- Usuários que desejam aprender visualmente as funções trigonométricas

## 4. Requisitos Funcionais

### 4.1 Visualização gráfica
- O sistema deve exibir um triângulo retângulo representado dinamicamente.
- O triângulo deve refletir alterações de ângulo e de lados em tempo real.
- O desenho deve identificar claramente:
  - ângulo θ
  - cateto oposto
  - cateto adjacente
  - hipotenusa

### 4.2 Ajuste de dados
- O usuário deve poder alterar o ângulo θ em um intervalo de 1° a 89°.
- O usuário deve poder alterar a hipotenusa.
- O usuário deve poder alterar o cateto oposto.
- O usuário deve poder alterar o cateto adjacente.
- O sistema deve recalcular os valores automaticamente.

### 4.3 Cálculos trigonométricos
- O sistema deve calcular:
  - sen(θ) = cateto oposto / hipotenusa
  - cos(θ) = cateto adjacente / hipotenusa
  - tan(θ) = cateto oposto / cateto adjacente
- Os valores devem ser exibidos com até 2 casas decimais.
- O sistema deve converter graus para radianos antes de usar as funções matemáticas do JavaScript.

### 4.4 Resultados visuais
- O sistema deve apresentar os resultados em painéis legíveis.
- Deve mostrar a fórmula e o valor final de cada razão trigonométrica.
- Deve incluir explicação textual passo a passo de cada cálculo.

### 4.5 Interatividade
- O sistema deve responder imediatamente às mudanças de entrada.
- Deve incluir botões rápidos para ângulos comuns.
- Deve conter ação de reset para retornar ao estado inicial.
- Deve permitir alternância entre tema claro e escuro.

## 5. Requisitos Não Funcionais

### 5.1 Usabilidade
- A interface deve ser simples, moderna e intuitiva.
- Deve ser responsiva para mobile e desktop.
- O layout deve manter legibilidade e organização em telas pequenas.

### 5.2 Performance
- As alterações devem ser processadas imediatamente sem atrasos perceptíveis.
- O aplicativo deve funcionar com JavaScript puro, sem dependências pesadas.

### 5.3 Manutenibilidade
- O código deve estar organizado em arquivos separados:
  - index.html
  - styles.css
  - script.js
- O código deve ser limpo, comentado e fácil de manter.

### 5.4 Compatibilidade
- Deve funcionar em navegadores modernos.
- Deve ser compatível com Android, iPhone e computadores desktop.

## 6. Regras de Negócio
- O ângulo deve ser sempre válido dentro do intervalo de 1° a 89°.
- Os valores dos lados devem permanecer positivos.
- O sistema deve respeitar a relação geométrica do triângulo retângulo.
- Os resultados devem ser calculados com base nos lados e no ângulo informado.

## 7. Critérios de Aceitação
- O usuário consegue ajustar o ângulo e observar o triângulo mudar em tempo real.
- O usuário consegue alterar os lados e verificar os cálculos atualizados.
- As fórmulas de seno, cosseno e tangente são exibidas corretamente.
- Os valores são arredondados para até 2 casas decimais.
- A interface funciona em telas pequenas e grandes.
- O projeto está organizado em arquivos separados e pronto para execução local.

## 8. Entregáveis
- HTML principal da interface
- Arquivo de estilos CSS
- Arquivo de lógica JavaScript
- README com instruções
- Plano de melhorias

## 9. Status Atual
O projeto contempla as principais funcionalidades educacionais e interativas previstas, com foco em visualização, usabilidade e clareza pedagógica.
