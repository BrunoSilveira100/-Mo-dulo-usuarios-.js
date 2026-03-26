// pedidos.js - Sistema de Pedidos
console.log('\n=== PEDIDOS.JS CARREGADO ===');


class GerenciadorPedidos {
    constructor() {
        this.pedidos = [];
        this.proximoId = 1;
    }
    
    
    adicionarPedido(cliente, itens, total) {
        const pedido = {
            id: this.proximoId++,
            cliente: cliente,
            itens: itens,
            total: total,
            status: 'pendente',
            data: new Date().toLocaleString('pt-BR')
        };
        
        this.pedidos.push(pedido);
        console.log(`✅ Pedido #${pedido.id} criado para ${cliente}`);
        return pedido;
    }
    
    
    listarPedidos() {
        console.log('\n--- LISTA DE PEDIDOS ---');
        if (this.pedidos.length === 0) {
            console.log('Nenhum pedido cadastrado.');
            return;
        }
        
        this.pedidos.forEach(pedido => {
            console.log(`\n#${pedido.id} - ${pedido.cliente}`);
            console.log(`Data: ${pedido.data}`);
            console.log(`Itens: ${pedido.itens.join(', ')}`);
            console.log(`Total: R$ ${pedido.total.toFixed(2)}`);
            console.log(`Status: ${pedido.status}`);
            console.log('---');
        });
    }
    
    
    buscarPedido(id) {
        const pedido = this.pedidos.find(p => p.id === id);
        if (pedido) {
            console.log(`\nPedido #${id} encontrado:`);
            console.log(pedido);
            return pedido;
        } else {
            console.log(`❌ Pedido #${id} não encontrado.`);
            return null;
        }
    }
    
    // 
    atualizarStatus(id, novoStatus) {
        const pedido = this.buscarPedido(id);
        if (pedido) {
            const statusAnterior = pedido.status;
            pedido.status = novoStatus;
            console.log(`✅ Status do pedido #${id} alterado de "${statusAnterior}" para "${novoStatus}"`);
            return true;
        }
        return false;
    }
    
    // Cancelar pedido
    cancelarPedido(id) {
        const pedido = this.buscarPedido(id);
        if (pedido && pedido.status !== 'cancelado') {
            pedido.status = 'cancelado';
            console.log(`❌ Pedido #${id} foi cancelado.`);
            return true;
        } else if (pedido && pedido.status === 'cancelado') {
            console.log(`⚠️  Pedido #${id} já está cancelado.`);
        }
        return false;
    }
    
    // Calcular total de vendas
    calcularTotalVendas() {
        const total = this.pedidos
            .filter(p => p.status !== 'cancelado')
            .reduce((soma, pedido) => soma + pedido.total, 0);
        
        console.log(`\n💰 Total de vendas: R$ ${total.toFixed(2)}`);
        return total;
    }
    
    
    mostrarEstatisticas() {
        const totalPedidos = this.pedidos.length;
        const pedidosPendentes = this.pedidos.filter(p => p.status === 'pendente').length;
        const pedidosFinalizados = this.pedidos.filter(p => p.status === 'finalizado').length;
        const pedidosCancelados = this.pedidos.filter(p => p.status === 'cancelado').length;
        
        console.log('\n--- ESTATÍSTICAS ---');
        console.log(`Total de pedidos: ${totalPedidos}`);
        console.log(`Pendentes: ${pedidosPendentes}`);
        console.log(`Finalizados: ${pedidosFinalizados}`);
        console.log(`Cancelados: ${pedidosCancelados}`);
        this.calcularTotalVendas();
    }
}

// Classe para produtos
class Produto {
    constructor(nome, preco, categoria) {
        this.nome = nome;
        this.preco = preco;
        this.categoria = categoria;
    }
    
    mostrarInfo() {
        console.log(`${this.nome} - R$ ${this.preco.toFixed(2)} (${this.categoria})`);
    }
}

// Classe para cliente
class Cliente {
    constructor(nome, email, telefone) {
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
        this.pedidos = [];
    }
    
    fazerPedido(itens, total) {
        const pedido = {
            id: Date.now(),
            itens: itens,
            total: total,
            data: new Date().toLocaleString('pt-BR')
        };
        
        this.pedidos.push(pedido);
        console.log(`🛒 ${this.nome} fez um pedido de R$ ${total.toFixed(2)}`);
        return pedido;
    }
    
    mostrarHistorico() {
        console.log(`\n📋 Histórico de pedidos de ${this.nome}:`);
        if (this.pedidos.length === 0) {
            console.log('Nenhum pedido ainda.');
            return;
        }
        
        this.pedidos.forEach(pedido => {
            console.log(`- Pedido #${pedido.id}: R$ ${pedido.total.toFixed(2)} em ${pedido.data}`);
        });
    }
}

// Testando o sistema
console.log('\n--- TESTANDO O SISTEMA DE PEDIDOS ---');

// Criando produtos
const produtos = [
    new Produto('Pizza Margherita', 35.00, 'Pizza'),
    new Produto('Hambúrguer', 22.50, 'Lanche'),
    new Produto('Refrigerante', 6.00, 'Bebida'),
    new Produto('Sorvete', 12.00, 'Sobremesa')
];

console.log('\n--- CARDÁPIO ---');
produtos.forEach(produto => produto.mostrarInfo());

// Criando clientes
const cliente1 = new Cliente('Ana Silva', 'ana@email.com', '99999-1111');
const cliente2 = new Cliente('Pedro Santos', 'pedro@email.com', '99999-2222');

// Criando gerenciador de pedidos
const gerenciador = new GerenciadorPedidos();

// Criando pedidos
console.log('\n--- CRIANDO PEDIDOS ---');
gerenciador.adicionarPedido('Ana Silva', ['Pizza Margherita', 'Refrigerante'], 41.00);
gerenciador.adicionarPedido('Pedro Santos', ['Hambúrguer', 'Refrigerante', 'Sorvete'], 40.50);
gerenciador.adicionarPedido('Maria Oliveira', ['Pizza Margherita', 'Sorvete'], 47.00);

// Listando pedidos
gerenciador.listarPedidos();

// Atualizando status
gerenciador.atualizarStatus(1, 'preparando');
gerenciador.atualizarStatus(2, 'entregue');
gerenciador.atualizarStatus(1, 'finalizado');

// Buscando pedido específico
gerenciador.buscarPedido(2);

// Cancelando pedido
gerenciador.cancelarPedido(3);

// Mostrando estatísticas
gerenciador.mostrarEstatisticas();

// Testando cliente fazendo pedido
console.log('\n--- CLIENTE FAZENDO PEDIDO ---');
cliente1.fazerPedido(['Pizza Margherita', 'Sorvete'], 47.00);
cliente1.fazerPedido(['Hambúrguer', 'Refrigerante'], 28.50);
cliente1.mostrarHistorico();

// Função utilitária para formatar moeda
function formatarMoeda(valor) {
    return `R$ ${valor.toFixed(2).replace('.', ',')}`;
}

console.log('\n--- EXEMPLO DE FORMATAÇÃO ---');
console.log(`Valor formatado: ${formatarMoeda(123.45)}`);

// Função para simular tempo de preparo
function simularPreparo(tempoMinutos) {
    return new Promise((resolve) => {
        console.log(`⏱️  Preparando pedido... (${tempoMinutos} minutos)`);
        setTimeout(() => {
            resolve('✅ Pedido pronto!');
        }, tempoMinutos * 1000); // Simulação rápida: 1 segundo = 1 minuto
    });
}



console.log('\n=== FIM DO PEDIDOS.JS ===');