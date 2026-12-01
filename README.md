# Projeto-Integrador

# Central de Utilidades - Etapa 1

Projeto Integrador da disciplina Programação Web I.

## Esta versão contém somente a Entrega 1

A primeira etapa trabalha os fundamentos de JavaScript. As entradas e saídas são feitas com `prompt()` e `alert()`, como solicitado no enunciado. Não foram implementados formulários nem manipulação do DOM para as ferramentas, pois esses conteúdos pertencem à Etapa 3.

## Arquivos

- `index.html`: título, descrição e apresentação das quatro ferramentas.
- `style.css`: estilos básicos da página.
- `script.js`: menu e lógica das quatro funcionalidades.

## Funcionalidades

1. **Calculadora de descontos:** solicita preço original e percentual; apresenta valor economizado e preço final.
2. **Calculadora de parcelas:** solicita valor total e quantidade de parcelas; calcula parcelas sem juros e valida a quantidade.
3. **Simulador de investimentos:** solicita valor inicial, aporte mensal, taxa mensal e período. Usa `for`; o rendimento é aplicado antes do aporte de cada mês.
4. **Divisor de despesas:** recebe despesas até que o usuário informe zero, usando `do...while`, e divide o total entre as pessoas.

O menu utiliza `switch` para selecionar a funcionalidade.

## Esboço das interfaces

O esboço pode ser feito em papel ou digitalmente. Para cada ferramenta, represente os seguintes campos e resultados:

- **Descontos:** preço original, percentual de desconto, valor economizado e preço final.
- **Parcelas:** valor total, quantidade de parcelas e valor de cada parcela.
- **Investimentos:** valor inicial, aporte mensal, taxa mensal, período, saldo final, total investido e rendimento.
- **Despesas:** campo para valor de cada despesa, quantidade de pessoas, total das despesas e valor por pessoa.

## Como executar

1. Mantenha `index.html`, `style.css` e `script.js` na mesma pasta.
2. Abra `index.html` em um navegador.
3. O menu aparecerá. Escolha uma opção digitando o número correspondente.
