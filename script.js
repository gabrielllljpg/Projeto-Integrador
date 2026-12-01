// Central de Utilidades - Etapa 1: Fundamentos de JavaScript

// Função para mostrar valores no formato de moeda.
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// 1. Calculadora de descontos
function calcularDesconto(preco, percentual) {
    const valorDesconto = preco * percentual / 100;
    const precoFinal = preco - valorDesconto;

    return {
        valorDesconto: valorDesconto,
        precoFinal: precoFinal
    };
}

function executarDescontos() {
    const preco = Number(prompt("Digite o preço original do produto:"));
    const percentual = Number(prompt("Digite o percentual de desconto:"));

    if (isNaN(preco) || isNaN(percentual) || preco <= 0 || percentual < 0 || percentual > 100) {
        alert("Valores inválidos. Informe um preço maior que zero e um desconto entre 0 e 100.");
        return;
    }

    const resultado = calcularDesconto(preco, percentual);

    alert(
        "Calculadora de Descontos\n\n" +
        "Preço original: " + formatarMoeda(preco) + "\n" +
        "Desconto: " + percentual + "%\n" +
        "Valor economizado: " + formatarMoeda(resultado.valorDesconto) + "\n" +
        "Preço final: " + formatarMoeda(resultado.precoFinal)
    );
}

// 2. Calculadora de parcelas
function calcularParcela(valorTotal, quantidade) {
    return valorTotal / quantidade;
}

function executarParcelas() {
    const valorTotal = Number(prompt("Digite o valor total da compra:"));
    const quantidade = Number(prompt("Digite a quantidade de parcelas:"));

    if (isNaN(valorTotal) || isNaN(quantidade) || valorTotal <= 0 ||
        quantidade <= 0 || !Number.isInteger(quantidade)) {
        alert("Dados inválidos. Informe um valor maior que zero e uma quantidade inteira de parcelas.");
        return;
    }

    const valorParcela = calcularParcela(valorTotal, quantidade);

    alert(
        "Calculadora de Parcelas\n\n" +
        "Valor total: " + formatarMoeda(valorTotal) + "\n" +
        "Quantidade de parcelas: " + quantidade + "\n" +
        "Valor de cada parcela: " + formatarMoeda(valorParcela)
    );
}

// 3. Simulador de investimentos
function simularInvestimento(valorInicial, aporteMensal, taxa, meses) {
    let saldo = valorInicial;
    let totalInvestido = valorInicial;

    // O rendimento é aplicado antes do aporte de cada mês.
    for (let mes = 1; mes <= meses; mes++) {
        saldo = saldo + (saldo * taxa / 100);
        saldo = saldo + aporteMensal;
        totalInvestido = totalInvestido + aporteMensal;
    }

    const rendimento = saldo - totalInvestido;

    return {
        saldoFinal: saldo,
        totalInvestido: totalInvestido,
        rendimento: rendimento
    };
}

function executarInvestimentos() {
    const valorInicial = Number(prompt("Digite o valor inicial do investimento:"));
    const aporteMensal = Number(prompt("Digite o valor do aporte mensal:"));
    const taxa = Number(prompt("Digite a taxa de rendimento mensal (em %):"));
    const meses = Number(prompt("Digite o período do investimento em meses:"));

    if (isNaN(valorInicial) || isNaN(aporteMensal) || isNaN(taxa) || isNaN(meses) ||
        valorInicial < 0 || aporteMensal < 0 || taxa < 0 ||
        meses <= 0 || !Number.isInteger(meses)) {
        alert("Dados inválidos. Não use valores negativos e informe um período inteiro maior que zero.");
        return;
    }

    const resultado = simularInvestimento(valorInicial, aporteMensal, taxa, meses);

    alert(
        "Simulador de Investimentos\n\n" +
        "Saldo final: " + formatarMoeda(resultado.saldoFinal) + "\n" +
        "Total investido: " + formatarMoeda(resultado.totalInvestido) + "\n" +
        "Rendimento obtido: " + formatarMoeda(resultado.rendimento)
    );
}

// 4. Divisor de despesas
function executarDespesas() {
    let totalDespesas = 0;
    let valorDespesa;

    // Continua recebendo despesas até o usuário digitar zero.
    do {
        valorDespesa = Number(prompt("Digite o valor de uma despesa (digite 0 para terminar):"));

        if (isNaN(valorDespesa) || valorDespesa < 0) {
            alert("Valor inválido. Digite um valor positivo ou zero para terminar.");
        } else {
            totalDespesas = totalDespesas + valorDespesa;
        }
    } while (valorDespesa !== 0);

    if (totalDespesas === 0) {
        alert("Nenhuma despesa foi informada.");
        return;
    }

    const quantidadePessoas = Number(prompt("Quantas pessoas participarão da divisão?"));

    if (isNaN(quantidadePessoas) || quantidadePessoas <= 0 ||
        !Number.isInteger(quantidadePessoas)) {
        alert("Quantidade de pessoas inválida. Informe um número inteiro maior que zero.");
        return;
    }

    const valorPorPessoa = totalDespesas / quantidadePessoas;

    alert(
        "Divisor de Despesas\n\n" +
        "Total das despesas: " + formatarMoeda(totalDespesas) + "\n" +
        "Quantidade de pessoas: " + quantidadePessoas + "\n" +
        "Valor por pessoa: " + formatarMoeda(valorPorPessoa)
    );
}

// Menu principal: o switch escolhe qual ferramenta será executada.
function mostrarMenu() {
    let opcao;

    do {
        opcao = prompt(
            "CENTRAL DE UTILIDADES\n\n" +
            "1 - Calculadora de Descontos\n" +
            "2 - Calculadora de Parcelas\n" +
            "3 - Simulador de Investimentos\n" +
            "4 - Divisor de Despesas\n" +
            "0 - Sair\n\n" +
            "Digite o número da ferramenta desejada:"
        );

        switch (opcao) {
            case "1":
                executarDescontos();
                break;
            case "2":
                executarParcelas();
                break;
            case "3":
                executarInvestimentos();
                break;
            case "4":
                executarDespesas();
                break;
            case "0":
                alert("Você saiu da Central de Utilidades.");
                break;
            case null:
                opcao = "0";
                break;
            default:
                alert("Opção inválida. Escolha uma opção de 0 a 4.");
        }
    } while (opcao !== "0");
}

// Inicia o menu quando a página termina de carregar.
window.addEventListener("load", mostrarMenu);
