export enum StatusRegistro {
  Inativo = 0,
  Ativo = 1
}

export interface AlunoRespostaDto {
  id: string;
  nome: string;
  cpf: string;
  dataNascimento: string;
  email?: string | null;
  status: StatusRegistro;
  createdAt: string;
  updatedAt?: string | null;
  deletedAt?: string | null;
}

export interface AlunosFiltroDto {
  nome?: string;
  page?: number;
  pageSize?: number;
}

export interface PaginacaoRespostaDto<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface AlunoCriarDto {
  nome: string;
  cpf: string;
  dataNascimento: string;
  email?: string | null;
}

export interface AlunoAtualizarDto {
  nome: string;
  cpf: string;
  dataNascimento: string;
  email?: string | null;
  status: StatusRegistro;
}
