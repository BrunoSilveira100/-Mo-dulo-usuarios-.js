1 - Crie um módulo usuarios.js

Defina e exporte um array de objetos com pelo menos 3 usuários contendo

nome, idade e cidade.
Filtre e transforme com arrow functions
No arquivo app.js, importe o array e use .filter() e .map() com arrow functions para listar apenas usuários maiores de 18 anos.
Use destructuring e template literals
Para cada usuário filtrado, use destructuring para extrair as propriedades e exiba uma mensagem formatada com template literal.
Bônus: use spread para combinar dados
Crie um segundo array de usuários e use o spread operator para combiná-los com o primeiro antes de filtrar. Use rest em uma função de exibição genérica.

2 - Resolva o problema abaixo sem usar loops (for, while) — apenas programação funcional!

- O Cenário
Você tem um array de pedidos de uma loja online. Cada pedido tem: cliente, valor, status ("aprovado" ou "pendente") e desconto (boolean).

- O Desafio

Filtre apenas os pedidos com status "aprovado"
Aplique 10% de desconto nos pedidos que tiverem desconto: true
Some o valor total de todos os pedidos filtrados e ajustados
Bônus: use encadeamento em uma única expressão

Dica
Pense na pipeline: filter() → map() → reduce(). Cada etapa resolve um pedaço do problema.
