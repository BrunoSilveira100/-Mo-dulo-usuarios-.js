// app.js - Exercícios JavaScript
console.log('=== APP.JS CARREGADO ===');

// Exercício 1: Variáveis e tipos de dados
console.log('\n--- Exercício 1: Variáveis ---');
let nome = 'João';
let idade = 25;
let altura = 1.75;
let estudante = true;

console.log(`Nome: ${nome}`);
console.log(`Idade: ${idade} anos`);
console.log(`Altura: ${altura}m`);
console.log(`Estudante: ${estudante}`);

// Exercício 2: Operações matemáticas
console.log('\n--- Exercício 2: Operações Matemáticas ---');
let a = 10;
let b = 3;

console.log(`Soma: ${a} + ${b} = ${a + b}`);
console.log(`Subtração: ${a} - ${b} = ${a - b}`);
console.log(`Multiplicação: ${a} × ${b} = ${a * b}`);
console.log(`Divisão: ${a} ÷ ${b} = ${a / b}`);
console.log(`Resto: ${a} % ${b} = ${a % b}`);

// Exercício 3: Funções
console.log('\n--- Exercício 3: Funções ---');

function saudacao(nome) {
    return `Olá, ${nome}!`;
}

function calcularAreaRetangulo(base, altura) {
    return base * altura;
}

function ehPar(numero) {
    return numero % 2 === 0;
}

console.log(saudacao('Maria'));
console.log(`Área do retângulo: ${calcularAreaRetangulo(5, 3)}m²`);
console.log(`O número 7 é par? ${ehPar(7)}`);
console.log(`O número 8 é par? ${ehPar(8)}`);

// Exercício 4: Arrays
console.log('\n--- Exercício 4: Arrays ---');
let frutas = ['maçã', 'banana', 'laranja', 'uva'];

console.log('Frutas:', frutas);
console.log('Primeira fruta:', frutas[0]);
console.log('Última fruta:', frutas[frutas.length - 1]);
console.log('Quantidade de frutas:', frutas.length);

// Adicionando e removendo itens
frutas.push('manga');
console.log('Depois de adicionar manga:', frutas);

frutas.pop();
console.log('Depois de remover o último:', frutas);

// Exercício 5: Objetos
console.log('\n--- Exercício 5: Objetos ---');
let pessoa = {
    nome: 'Carlos',
    idade: 30,
    cidade: 'São Paulo',
    hobbies: ['ler', 'correr', 'cozinhar'],
    
    apresentar: function() {
        return `Olá, meu nome é ${this.nome}, tenho ${this.idade} anos e moro em ${this.cidade}.`;
    }
};

console.log('Pessoa:', pessoa);
console.log('Nome:', pessoa.nome);
console.log('Idade:', pessoa['idade']);
console.log(pessoa.apresentar());

// Exercício 6: Estruturas condicionais
console.log('\n--- Exercício 6: Condicionais ---');
let nota = 85;

if (nota >= 90) {
    console.log(`Nota ${nota}: Excelente!`);
} else if (nota >= 70) {
    console.log(`Nota ${nota}: Bom trabalho!`);
} else if (nota >= 50) {
    console.log(`Nota ${nota}: Precisa melhorar.`);
} else {
    console.log(`Nota ${nota}: Reprovado.`);
}

// Exercício 7: Laços de repetição
console.log('\n--- Exercício 7: Laços ---');

// For
console.log('Contagem de 1 a 5:');
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// While
console.log('Contagem regressiva de 5 a 1:');
let contador = 5;
while (contador >= 1) {
    console.log(contador);
    contador--;
}

// ForEach com array
console.log('Frutas com foreach:');
frutas.forEach(fruta => {
    console.log(`- ${fruta}`);
});

// Exercício 8: Manipulação de strings
console.log('\n--- Exercício 8: Strings ---');
let texto = 'JavaScript é incrível!';

console.log('Texto original:', texto);
console.log('Maiúsculas:', texto.toUpperCase());
console.log('Minúsculas:', texto.toLowerCase());
console.log('Tamanho:', texto.length);
console.log('Contém "Java":', texto.includes('Java'));
console.log('Substituição:', texto.replace('incrível', 'fantástico'));

// Exercício 9: Data e hora
console.log('\n--- Exercício 9: Data e Hora ---');
let dataAtual = new Date();

console.log('Data completa:', dataAtual);
console.log('Dia:', dataAtual.getDate());
console.log('Mês:', dataAtual.getMonth() + 1); // Janeiro é 0
console.log('Ano:', dataAtual.getFullYear());
console.log('Hora:', dataAtual.getHours());
console.log('Minutos:', dataAtual.getMinutes());

// Formatação personalizada
let dataFormatada = `${dataAtual.getDate()}/${dataAtual.getMonth() + 1}/${dataAtual.getFullYear()}`;
console.log('Data formatada:', dataFormatada);

// Exercício 10: Funções avançadas
console.log('\n--- Exercício 10: Funções Avançadas ---');

// Função com parâmetros padrão
function calcularDesconto(preco, desconto = 0.1) {
    return preco - (preco * desconto);
}

console.log(`Preço com desconto padrão (10%): R$ ${calcularDesconto(100)}`);
console.log(`Preço com desconto de 20%: R$ ${calcularDesconto(100, 0.2)}`);

// Arrow function
const quadrado = x => x * x;
const soma = (a, b) => a + b;

console.log(`Quadrado de 5: ${quadrado(5)}`);
console.log(`Soma de 3 e 7: ${soma(3, 7)}`);

console.log('\n=== FIM DO APP.JS ===');