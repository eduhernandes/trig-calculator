# Plano de Melhorias do Aplicativo de Razões Trigonométricas

## Objetivo
Elevar o aplicativo de uma ferramenta visual básica para uma experiência didática mais completa, com melhor clareza visual, mais flexibilidade de entrada e maior valor pedagógico.

## Status atual da implementação

### Concluído
- [x] Permitir edição da hipotenusa, do cateto oposto e do cateto adjacente
- [x] Ajustar o triângulo dinamicamente em tempo real conforme o ângulo e os lados
- [x] Exibir fórmulas com valores numéricos e resultado final
- [x] Adicionar explicação passo a passo de seno, cosseno e tangente
- [x] Melhorar o contraste visual dos lados e do ângulo no desenho
- [x] Incluir legenda visual dos elementos do triângulo
- [x] Adicionar reset do estado inicial
- [x] Adicionar alternância de tema claro/escuro
- [x] Melhorar a responsividade e feedback visual geral

### Parcialmente concluído
- [ ] Aprimorar validações de entrada com mensagens mais amigáveis e limites educacionais
- [ ] Incluir comparação entre ângulos e cenários de estudo
- [ ] Criar modo de apresentação ou foco em aula
- [ ] Expandir recursos avançados como exportação, impressão ou histórico

### Em fila para a próxima fase
- [ ] Modo de comparação entre ângulos
- [ ] Modo de apresentação / foco em aula
- [ ] Recursos extras de exportação e relatórios

---

## Fase 1 — Melhorar a usabilidade imediata

### 1. Permitir edição dos três lados
- Hipotenusa
- Cateto oposto
- Cateto adjacente

#### O que muda
- O usuário consegue alterar qualquer dimensão do triângulo.
- O aplicativo recalcula automaticamente todos os resultados.
- O triângulo se adapta em tempo real.

#### Benefício
- Maior liberdade de exploração.
- Melhor entendimento da relação entre ângulo e lados.
- Experiência mais útil para estudo prático.

#### Prioridade
- Alta

---

## Fase 2 — Tornar a explicação mais didática

### 2. Exibir as fórmulas por etapa
Em vez de mostrar apenas o resultado final, o app pode apresentar:

- seno = cateto oposto / hipotenusa
- cosseno = cateto adjacente / hipotenusa
- tangente = cateto oposto / cateto adjacente

Também é interessante mostrar:
- os valores numéricos substituídos na fórmula
- identificação clara de cada lado do triângulo

#### Benefício
- O aluno entende a lógica, não apenas o número.
- Aprendizagem conceitual mais forte.

#### Prioridade
- Alta

---

## Fase 3 — Melhorar a compreensão visual

### 3. Destaque mais claro dos lados e do ângulo
- cores com maior contraste
- labels mais legíveis
- linhas com espessura diferenciada por categoria

Pode incluir uma legenda fixa com:
- Ângulo θ
- Cateto oposto
- Cateto adjacente
- Hipotenusa

#### Benefício
- Leitura do desenho mais rápida e intuitiva.
- Menor esforço mental para interpretar a figura.

#### Prioridade
- Média/Alta

---

## Fase 4 — Aprimorar a interatividade

### 4. Adicionar modos de exploração
- modo livre
- modo exemplo
- modo comparação

#### Exemplos
- Exemplo: 30°
- Exemplo: 45°
- Comparar dois ângulos

#### Benefício
- Mais engajamento.
- Melhor suporte para apresentação.
- Ajuda na memorização de valores comuns.

#### Prioridade
- Média

---

## Fase 5 — Tornar o app mais didático para aula

### 5. Texto explicativo ao lado
Adicionar blocos como:
- “Se o ângulo aumenta, o cateto oposto aumenta?”
- “O cosseno diminui quando θ cresce?”
- “A tangente cresce mais rápido que o seno?”

#### Benefício
- Transforma o app em ferramenta de reflexão.
- Aperfeiçoa o entendimento conceitual.

#### Prioridade
- Média

---

## Fase 6 — Refinar UX/UI visual

### 6. Melhorar animações e feedback visual
- transição suave do triângulo
- hover mais elegante nos cards
- feedback ao clicar em presets
- foco visual nos campos de entrada

#### Benefício
- Aparência mais profissional.
- Melhor experiência para o usuário.
- Feedback mais claro durante a interação.

#### Prioridade
- Média

---

## Fase 7 — Fortalecer validação e robustez

### 7. Validar entradas de forma inteligente
- impedir valores inválidos
- arredondar corretamente
- mostrar alertas sutis quando o valor estiver fora do limite

#### Benefício
- Menos fricção no uso.
- Experiência mais estável.

#### Prioridade
- Média

---

## Fase 8 — Expandir a utilidade do app

### 8. Adicionar recursos avançados
- modo escuro melhorado
- exportar imagem do triângulo
- imprimir ou compartilhar a tela
- painel de histórico de valores

#### Benefício
- Aplicativo mais completo.
- Útil em apresentação ou relatório.

#### Prioridade
- Baixa

---

## Priorização recomendada

### Sprint 1
1. Permitir editar cateto oposto e adjacente
2. Mostrar fórmulas passo a passo
3. Melhorar o destaque visual dos lados

### Sprint 2
4. Adicionar exemplos e comparação entre ângulos
5. Melhorar animações e feedback visual
6. Melhorar validações de entrada

### Sprint 3
7. Modo de aprendizagem guiada
8. Exportação e impressão
9. Recursos extras de apresentação

---

## Conclusão
O maior impacto vem de transformar o app de “calculadora visual” para “ferramenta de aprendizagem”. Se priorizarmos os itens certos, o resultado será um projeto mais útil, mais bonito e melhor para uso em contexto educacional.

As melhorias com maior ganho pedagógico e visual são:

- editar todos os lados do triângulo
- mostrar a fórmula em etapas
- reforçar a leitura visual do desenho

