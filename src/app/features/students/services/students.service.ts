import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { API_BASE_URL } from '../../../core/config/api.config';
import {
  AlunoAtualizarDto,
  AlunoCriarDto,
  AlunoRespostaDto,
  AlunosFiltroDto,
  PaginacaoRespostaDto
} from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class AlunosService {
  private readonly endpoint = `${API_BASE_URL}/alunos`;

  constructor(private readonly http: HttpClient) {}

  listar(filtro: AlunosFiltroDto = {}): Observable<PaginacaoRespostaDto<AlunoRespostaDto>> {
    let params = new HttpParams();

    if (filtro.nome?.trim()) {
      params = params.set('nome', filtro.nome.trim());
    }

    if (filtro.page) {
      params = params.set('page', filtro.page);
    }

    if (filtro.pageSize) {
      params = params.set('pageSize', filtro.pageSize);
    }

    return this.http
      .get<unknown>(this.endpoint, { params })
      .pipe(map((resposta) => this.normalizarRespostaPaginada<AlunoRespostaDto>(resposta)));
  }

  criar(dto: AlunoCriarDto): Observable<AlunoRespostaDto> {
    return this.http.post<AlunoRespostaDto>(this.endpoint, dto);
  }

  atualizar(id: string, dto: AlunoAtualizarDto): Observable<AlunoRespostaDto> {
    return this.http.put<AlunoRespostaDto>(`${this.endpoint}/${id}`, dto);
  }

  remover(id: string): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }

  private normalizarRespostaPaginada<T>(resposta: unknown): PaginacaoRespostaDto<T> {
    const origem = (resposta ?? {}) as Record<string, unknown>;
    const items = this.extrairItems<T>(origem);
    const totalCount = this.extrairNumero(
      origem,
      ['totalCount', 'total', 'count', 'totalItens'],
      items.length
    );
    const pageSize = this.extrairNumero(
      origem,
      ['pageSize', 'limit', 'perPage', 'tamanhoPagina'],
      items.length || 10
    );
    const page = this.extrairNumero(origem, ['page', 'pageNumber', 'currentPage', 'pagina'], 1);
    const totalPages = this.extrairNumero(
      origem,
      ['totalPages', 'pages', 'totalPaginas'],
      Math.max(1, Math.ceil(totalCount / Math.max(pageSize, 1)))
    );

    return {
      items,
      page,
      pageSize,
      totalCount,
      totalPages
    };
  }

  private extrairItems<T>(origem: Record<string, unknown>): T[] {
    const possiveisChaves = ['items', 'itens', 'data', 'results', 'registros'];

    for (const chave of possiveisChaves) {
      const valor = origem[chave];
      if (Array.isArray(valor)) {
        return valor as T[];
      }
    }

    return Array.isArray(origem) ? (origem as T[]) : [];
  }

  private extrairNumero(
    origem: Record<string, unknown>,
    chaves: string[],
    padrao: number
  ): number {
    for (const chave of chaves) {
      const valor = origem[chave];
      if (typeof valor === 'number' && Number.isFinite(valor)) {
        return valor;
      }
    }

    return padrao;
  }
}
