
import { Cliente, Veiculo, Servico, Orcamento, User } from './types';

export const CLIENTES: Cliente[] = [
    { id: 1, nome: 'João Silva', telefone: '(11) 98765-4321', email: 'joao@email.com', cpf: '123.456.789-00', endereco: 'Rua das Flores, 123' },
    { id: 2, nome: 'Maria Santos', telefone: '(11) 97654-3210', email: 'maria@email.com', cpf: '987.654.321-00', endereco: 'Av. Principal, 456' },
    { id: 3, nome: 'Pedro Oliveira', telefone: '(11) 96543-2109', email: 'pedro@email.com', cpf: '456.789.123-00', endereco: 'Rua do Comércio, 789' }
];

export const VEICULOS: Veiculo[] = [
    { id: 1, placa: 'ABC-1234', modelo: 'Civic', marca: 'Honda', cor: 'Prata', ano: 2020, chassi: '9BWZZZ377VT004251', clienteId: 1 },
    { id: 2, placa: 'XYZ-5678', modelo: 'Corolla', marca: 'Toyota', cor: 'Branco', ano: 2021, chassi: '9BWZZZ377VT004252', clienteId: 2 },
    { id: 3, placa: 'DEF-9012', modelo: 'Onix', marca: 'Chevrolet', cor: 'Preto', ano: 2019, chassi: '9BWZZZ377VT004253', clienteId: 3 }
];

export const SERVICOS: Servico[] = [
    { id: 1, nome: 'Pintura Completa', descricao: 'Pintura completa do veículo', valor: 3500, categoria: 'Pintura' },
    { id: 2, nome: 'Lanternagem Porta', descricao: 'Reparo de lanternagem em porta', valor: 800, categoria: 'Lanternagem' },
    { id: 3, nome: 'Polimento Cristalizado', descricao: 'Polimento com cristalização', valor: 450, categoria: 'Polimento' },
    { id: 4, nome: 'Funilaria Capô', descricao: 'Reparo de funilaria no capô', valor: 600, categoria: 'Funilaria' },
    { id: 5, nome: 'Pintura Paralama', descricao: 'Pintura de paralama', valor: 400, categoria: 'Pintura' }
];

export const ORCAMENTOS: Orcamento[] = [
    {
        id: 1,
        clienteId: 1,
        veiculoId: 1,
        data: '2024-01-15',
        status: 'aprovado',
        servicos: [
            { servicoId: 1, quantidade: 1, valor: 3500 },
            { servicoId: 3, quantidade: 1, valor: 450 }
        ],
        maoDeObra: 500,
        tempoEstimado: '5 dias',
        desconto: 0,
        observacoes: 'Cliente solicitou pintura na cor original',
        modificacoes: []
    },
    {
        id: 2,
        clienteId: 2,
        veiculoId: 2,
        data: '2024-01-18',
        status: 'execucao',
        servicos: [
            { servicoId: 2, quantidade: 2, valor: 1600 }
        ],
        maoDeObra: 300,
        tempoEstimado: '3 dias',
        desconto: 100,
        observacoes: 'Reparos nas portas dianteiras',
        modificacoes: []
    },
    {
        id: 3,
        clienteId: 3,
        veiculoId: 3,
        data: '2024-01-10',
        status: 'aberto',
        servicos: [
            { servicoId: 4, quantidade: 1, valor: 600 },
            { servicoId: 5, quantidade: 1, valor: 400 }
        ],
        maoDeObra: 200,
        tempoEstimado: '2 dias',
        desconto: 0,
        observacoes: 'Aguardando aprovação do cliente',
        modificacoes: []
    }
];

export const USERS: User[] = [
    { id: 1, username: 'admin', password: 'admin123', nome: 'Administrador' }
];
