
export interface User {
  id: number;
  username: string;
  password?: string;
  nome: string;
}

export interface Cliente {
  id: number;
  nome: string;
  telefone: string;
  email: string;
  cpf: string;
  endereco: string;
}

export interface Veiculo {
  id: number;
  placa: string;
  modelo: string;
  marca: string;
  cor: string;
  ano: number;
  chassi: string;
  clienteId: number;
}

export interface Servico {
  id: number;
  nome: string;
  descricao: string;
  valor: number;
  categoria: string;
}

export interface OrcamentoServico {
  servicoId: number;
  quantidade: number;
  valor: number;
}

export interface Modificacao {
  data: string;
  usuario: string;
  alteracao: string;
}

export type OrcamentoStatus = 'aberto' | 'aprovado' | 'execucao' | 'concluido';

export interface Orcamento {
  id: number;
  clienteId: number;
  veiculoId: number;
  data: string;
  status: OrcamentoStatus;
  servicos: OrcamentoServico[];
  maoDeObra: number;
  tempoEstimado: string;
  desconto: number;
  observacoes: string;
  modificacoes: Modificacao[];
}

export type View = 'dashboard' | 'orcamentos' | 'clientes' | 'veiculos' | 'servicos';

export interface DataContextType {
    clientes: Cliente[];
    veiculos: Veiculo[];
    servicos: Servico[];
    orcamentos: Orcamento[];
    getCliente: (id: number) => Cliente | undefined;
    getVeiculo: (id: number) => Veiculo | undefined;
    getServico: (id: number) => Servico | undefined;
    
    adicionarCliente: (cliente: Omit<Cliente, 'id'>) => void;
    editarCliente: (id: number, dados: Partial<Cliente>) => void;
    excluirCliente: (id: number) => void;
    
    adicionarVeiculo: (veiculo: Omit<Veiculo, 'id'>) => void;
    editarVeiculo: (id: number, dados: Partial<Veiculo>) => void;
    excluirVeiculo: (id: number) => void;

    adicionarServico: (servico: Omit<Servico, 'id'>) => void;
    editarServico: (id: number, dados: Partial<Servico>) => void;
    excluirServico: (id: number) => void;

    adicionarOrcamento: (orcamento: Omit<Orcamento, 'id' | 'data' | 'modificacoes'>) => void;
    editarOrcamento: (id: number, dados: Partial<Orcamento>) => void;
    excluirOrcamento: (id: number) => void;

    calcularTotal: (orcamento: Orcamento) => number;
}
