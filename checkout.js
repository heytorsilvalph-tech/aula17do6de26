
// Função que simula a verificação de estoque
function verificarEstoque(produtoId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (produtoId > 0) {
                resolve("Estoque verificado com sucesso: Produto disponível.");
            } else {
                reject(new Error("Falha na verificação: Produto indisponível por falta de estoque."));
            }
        }, 1000); // Espera 1 segundo
    });
}

// Função que simula o processamento de pagamento
function processarPagamento(valor) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (valor > 0) {
                resolve("Pagamento processado com sucesso: Status PAGO.");
            } else {
                reject(new Error("Falha no pagamento: Transação rejeitada por saldo insuficiente."));
            }
        }, 1500); // Espera 1,5 segundos
    });
}



async function finalizarCompra(produtoId, valorTotal) {
    console.log(`\n--- Iniciando checkout para o Produto ID: ${produtoId} ---`);
    
    try {
        // Passo 1: Verifica o estoque
        console.log("Aguardando verificação de estoque...");
        const resultadoEstoque = await verificarEstoque(produtoId);
        console.log(`=> ${resultadoEstoque}`);

        // Passo 2: Processa o pagamento
        console.log("Aguardando processamento do pagamento...");
        const resultadoPagamento = await processarPagamento(valorTotal);
        console.log(`=> ${resultadoPagamento}`);

        // Sucesso total
        console.log("==========================================");
        console.log(" COMPRA FINALIZADA COM SUCESSO!");
        

    } catch (erro) {
        // Trata qualquer erro que aconteça no meio do caminho
        console.log("==========================================");
        console.log(` ALERTA DE ERRO: ${erro.message}`);
        
    }
}



// Executa o cenário de sucesso
finalizarCompra(0, 50000.00); 

// Para testar cenários de erro, basta descomentar as linhas abaixo:
// finalizarCompra(0, 150.00);   // Força erro de estoque (produtoId <= 0)
// finalizarCompra(101, 0);     // Força erro de pagamento (valorTotal <= 0)