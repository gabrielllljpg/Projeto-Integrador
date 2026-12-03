function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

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

function simularInvestimento(valorInicial, aporteMensal, taxa, meses) {
    let saldo = valorInicial;
    let totalInvestido = valorInicial;

    for (let mes = 1; mes <= meses; mes++) {
        saldo = saldo + (saldo * taxa / 100);
        saldo = saldo + aporteMensal;
        totalInvestido = totalInvestido + aporteMensal;
    }

    return {
        saldoFinal: saldo,
        totalInvestido: totalInvestido,
        rendimento: saldo - totalInvestido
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

function cadastrarDespesas() {
    const despesas = [];
    let continuar = "s";

    while (continuar === "s") {
        const descricao = prompt("Digite a descrição da despesa:");

        if (descricao === null) {
            break;
        }

        if (descricao.trim() === "") {
            alert("A descrição não pode ficar vazia.");
            continue;
        }

        const valorInformado = prompt("Digite o valor da despesa:");

        if (valorInformado === null) {
            break;
        }

        const valor = Number(valorInformado);

        if (isNaN(valor) || valor <= 0) {
            alert("Valor inválido. Digite um número maior que zero.");
            continue;
        }

        const despesa = {
            descricao: descricao.trim(),
            valor: valor
        };

        despesas.push(despesa);

        continuar = prompt("Deseja cadastrar outra despesa? (s/n)");

        if (continuar === null) {
            continuar = "n";
        } else {
            continuar = continuar.toLowerCase().trim();
        }

        while (continuar !== "s" && continuar !== "n") {
            continuar = prompt("Opção inválida. Digite s para continuar ou n para terminar.");

            if (continuar === null) {
                continuar = "n";
            } else {
                continuar = continuar.toLowerCase().trim();
            }
        }
    }

    return despesas;
}

function calcularTotalDespesas(despesas) {
    let total = 0;

    for (let i = 0; i < despesas.length; i++) {
        total = total + despesas[i].valor;
    }

    return total;
}

function listarDespesas(despesas) {
    let detalhes = "";

    for (let i = 0; i < despesas.length; i++) {
        detalhes += (i + 1) + " - " +
            despesas[i].descricao + ": " +
            formatarMoeda(despesas[i].valor) + "\n";
    }

    return detalhes;
}

function calcularValorPorPessoa(total, quantidadePessoas) {
    return total / quantidadePessoas;
}

function executarDespesas() {
    const despesas = cadastrarDespesas();

    if (despesas.length === 0) {
        alert("Nenhuma despesa foi cadastrada.");
        return;
    }

    const quantidadePessoas = Number(prompt("Quantas pessoas participarão da divisão?"));

    if (isNaN(quantidadePessoas) || quantidadePessoas <= 0 ||
        !Number.isInteger(quantidadePessoas)) {
        alert("Quantidade de pessoas inválida. Informe um número inteiro maior que zero.");
        return;
    }

    const total = calcularTotalDespesas(despesas);
    const valorPorPessoa = calcularValorPorPessoa(total, quantidadePessoas);
    const detalhes = listarDespesas(despesas);

    alert(
        "DIVISOR DE DESPESAS\n\n" +
        "Despesas cadastradas:\n" +
        detalhes + "\n" +
        "Total das despesas: " + formatarMoeda(total) + "\n" +
        "Quantidade de pessoas: " + quantidadePessoas + "\n" +
        "Valor por pessoa: " + formatarMoeda(valorPorPessoa)
    );
}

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

window.addEventListener("load", mostrarMenu);
