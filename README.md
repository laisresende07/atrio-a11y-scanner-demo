# Átrio — Accessibility Audit Framework (Portfolio Demo)

Átrio é um framework de auditoria de acessibilidade digital baseado nas diretrizes **WCAG**.

Este repositório apresenta uma **versão demonstrativa do processo, da arquitetura e da lógica de análise**
utilizada em auditorias profissionais de acessibilidade, com foco em garantir que produtos digitais tenham
a porta de entrada aberta para todos.

> ⚠️ Este projeto existe para **portfólio e discussão técnica**.  
> Não se trata de uma ferramenta pública nem de um scanner gratuito.

---

## Contexto

Ferramentas automáticas identificam apenas parte dos problemas de acessibilidade.
Acessibilidade real exige:

- testes automatizados como apoio  
- avaliações manuais estruturadas  
- análise humana e priorização por impacto  

O Átrio parte de uma premissa clara:

**acessibilidade não é checklist, é responsabilidade de produto.**

---

## O que este repositório demonstra

- Estrutura de um auditor de acessibilidade
- Organização de regras e critérios WCAG
- Separação clara entre testes automáticos e manuais
- Processo de auditoria orientado ao impacto no usuário
- Forma de organização e comunicação dos resultados

Este repositório **não executa auditorias reais**.

---

## Testes automatizados (apoio técnico)

Os testes automatizados atuam como **primeira camada de diagnóstico**, ajudando a identificar falhas técnicas recorrentes, como:

- Contraste insuficiente de cores (WCAG 1.4.3)
- Estrutura incorreta de headings (WCAG 1.3.1)
- Inputs sem label associado
- Falta de foco visível (WCAG 2.4.7)
- Uso inadequado de atributos ARIA

> O Lighthouse é utilizado apenas como **referência técnica inicial**  
> e **não representa o resultado final da auditoria**.

---

## Testes customizados (7 critérios)

Os testes customizados do Átrio focam em **comportamento, navegação e semântica**, aspectos que scanners automáticos geralmente não detectam bem:

1. Hierarquia de títulos  
2. Navegabilidade por teclado (focus traps)  
3. Foco visual (WCAG 2.4.7)  
4. Semântica e ARIA  
5. Skip link (“Pular para o Conteúdo”)  
6. Feedback visual em estados interativos  
7. Equivalência de conteúdo (links, botões e imagens)  

Esses testes exigem **análise humana, contexto e julgamento técnico**.

---

## Processo de auditoria

O processo de auditoria no Átrio segue cinco etapas:

1. Análise automatizada inicial  
2. Execução de testes customizados  
3. Análise humana dos resultados  
4. Priorização por impacto e risco  
5. Orientação clara para correção  

O objetivo não é apenas listar erros, mas **ajudar equipes a decidir por onde começar**.

---

## Interface — Coleta inicial de contexto

A tela abaixo representa a interface utilizada para coletar informações iniciais antes de uma auditoria.

Essa etapa ajuda a:
- definir o escopo
- compreender o tipo de página ou sistema

![Audit form](docs/screenshots/audit-form.png)

> Interface apresentada apenas para fins ilustrativos.  
> A execução real da auditoria ocorre em ambiente profissional.

---

## Visualização do processo — Execução da auditoria

A tela abaixo ilustra a etapa de execução da auditoria no Átrio.

Ela demonstra como os testes são organizados em sequência,
reforçando que a auditoria combina ferramentas automatizadas
com validações comportamentais e semânticas.

![Audit loading](docs/screenshots/audit-loading.png)

> Visualização ilustrativa.  
> Não representa execução real em ambiente público.

---

## Visualização do relatório de auditoria

A tela abaixo exemplifica como os resultados de uma auditoria
são organizados e apresentados no Átrio.

O relatório separa claramente:
- métricas automatizadas (Lighthouse)
- testes customizados
- detalhamento técnico orientado à correção
- ação para criar relatório comercial

![Audit result](docs/screenshots/audit-result.png)

> Esta visualização representa um **exemplo ilustrativo de relatório**.  
> Os dados exibidos não correspondem a uma auditoria real.  
> O relatório completo é entregue apenas em contexto profissional.

---

### Detalhamento técnico dos testes

A seção abaixo exemplifica como os testes customizados do Átrio
são detalhados no relatório, com foco em problemas que impactam
diretamente usuários de teclado e tecnologias assistivas.

![Audit details](docs/screenshots/audit-details.png)

---

## Limitações desta versão

Esta é uma versão **exclusivamente demonstrativa**:

- Não executa auditorias em URLs externas  
- Não gera relatórios comerciais  
- Não cobre todos os critérios WCAG  
- Não deve ser utilizada para conformidade legal  

---

## Uso profissional

A aplicação completa do Átrio, com execução real dos testes,
geração de relatórios, priorização avançada e acompanhamento técnico,
é utilizada **internamente em auditorias profissionais de acessibilidade**.

Este repositório existe para **portfólio, aprendizado e discussão técnica**.

---

## Status

Projeto em evolução contínua, com foco em:

- clareza de processo  
- qualidade técnica  
- acessibilidade como responsabilidade estrutural do produto  