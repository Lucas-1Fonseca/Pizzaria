// app/pizzaria/data.ts

export type Pizza = {
    id: number;
    nome: string;
    preco: number;
    imagem: string;
    descricao: string;
};

export const pizzas: Pizza[] = [
    {
        id: 1,
        nome: 'Margherita',
        preco: 25.0,
        imagem: 'https://rossopizza.com.br/salao/wp-content/uploads/2019/09/istock-181175167.jpg',
        descricao: 'Molho de tomate, mussarela e manjericão.',
    },
    {
        id: 2,
        nome: 'Pepperoni',
        preco: 32.5,
        imagem: 'https://www.galbani.com.br/wp-content/uploads/2025/04/image-51.jpeg',
        descricao: 'Mussarela, pepperoni e orégano.',
    },
    {
        id: 3,
        nome: 'Quatro Queijos',
        preco: 30.0,
        imagem: 'https://redefoodservice.com.br/wp-content/uploads/2023/07/Pizza-Quatro-Queijos.jpg',
        descricao: 'Mussarela, gorgonzola, parmesão e provolone.',
    },
    {
        id: 4,
        nome: 'Portuguesa',
        preco: 28.5,
        imagem: 'https://folhadomate.com/wp-content/uploads/2016/09/48388-receita-de-pizza-portuguesa-1.jpg',
        descricao: 'Mussarela, presunto, cebola, ovo e azeitonas.',
    },
];