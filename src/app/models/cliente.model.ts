export interface Cliente {
  id?: number;
  nome: string;
  agencia?: string;
  conta?: string;
  tipoConta?: 'Corrente' | 'Poupanca';
  cpfCnpj?: string;
  perfil?: 'PF' | 'PJ' | string;
  gerente?: string;
  userId?: number;
}
