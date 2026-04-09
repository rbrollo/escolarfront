import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import { StudentFormModalComponent } from '../../components/student-form-modal/student-form-modal.component';
import { CreateButtonComponent } from '../../../../shared/components/create-button/create-button.component';
import { CpfPipe } from '../../../../shared/pipes/cpf.pipe';
import { normalizeCpf } from '../../../../shared/utils/cpf.util';
import { PaginacaoRespostaDto, StatusRegistro } from '../../models/student.model';
import { AlunosService } from '../../services/students.service';

@Component({
  selector: 'app-pagina-alunos',
  imports: [CommonModule, ReactiveFormsModule, StudentFormModalComponent, CreateButtonComponent, CpfPipe],
  templateUrl: './students-page.component.html',
  styleUrl: './students-page.component.css'
})
export class PaginaAlunosComponent implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly toastr = inject(ToastrService);

  readonly statusRegistro = StatusRegistro;
  readonly alunosForm = this.formBuilder.nonNullable.group({
    id: [''],
    nome: ['', [Validators.required, Validators.minLength(3)]],
    cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
    dataNascimento: ['', Validators.required],
    email: ['', Validators.email],
    status: [StatusRegistro.Ativo]
  });
  readonly filtroForm = this.formBuilder.nonNullable.group({
    nome: ['']
  });

  alunos: Array<{
    id: string;
    nome: string;
    cpf: string;
    dataNascimento: string;
    email?: string | null;
    status: StatusRegistro;
    createdAt: string;
  }> = [];

  carregando = false;
  salvando = false;
  removendo = false;
  modalFormularioAberto = false;
  alunoPendenteExclusao: { id: string; nome: string } | null = null;
  paginaAtual = 1;
  tamanhoPagina = 10;
  totalRegistros = 0;
  totalPaginas = 1;

  constructor(private readonly alunosService: AlunosService) {}

  ngOnInit(): void {
    this.carregarAlunos();
  }

  get emEdicao(): boolean {
    return this.alunosForm.controls.id.value.trim().length > 0;
  }

  abrirModalCadastro(): void {
    this.limparFormulario();
    this.modalFormularioAberto = true;
  }

  fecharModalFormulario(): void {
    if (this.salvando) {
      return;
    }

    this.modalFormularioAberto = false;
    this.limparFormulario();
  }

  carregarAlunos(): void {
    this.carregando = true;

    this.alunosService
      .listar({
        nome: this.filtroForm.controls.nome.value,
        page: this.paginaAtual,
        pageSize: this.tamanhoPagina
      })
      .subscribe({
      next: (resposta) => {
        this.aplicarPaginacao(resposta);
        this.alunos = resposta.items
          .map((aluno) => ({
            ...aluno,
            dataNascimento: this.paraDataInput(aluno.dataNascimento),
            createdAt: this.paraDataVisual(aluno.createdAt)
          }));
        this.carregando = false;
      },
      error: () => {
        this.carregando = false;
        this.toastr.error('Não foi possível carregar os alunos.', 'Erro');
      }
    });
  }

  salvar(): void {
    if (this.alunosForm.invalid) {
      this.alunosForm.markAllAsTouched();
      return;
    }

    this.salvando = true;

    const valor = this.alunosForm.getRawValue();

    if (!this.emEdicao) {
      this.alunosService
        .criar({
          nome: valor.nome.trim(),
          cpf: normalizeCpf(valor.cpf),
          dataNascimento: valor.dataNascimento,
          email: valor.email.trim() || null
        })
        .subscribe({
          next: () => {
            this.salvando = false;
            this.modalFormularioAberto = false;
            this.toastr.success('Aluno cadastrado com sucesso.', 'Sucesso');
            this.limparFormulario();
            this.carregarAlunos();
          },
          error: () => {
            this.salvando = false;
            this.toastr.error('Não foi possível cadastrar o aluno.', 'Erro');
          }
        });
      return;
    }

    this.alunosService
      .atualizar(valor.id, {
        nome: valor.nome.trim(),
        cpf: normalizeCpf(valor.cpf),
        dataNascimento: valor.dataNascimento,
        email: valor.email.trim() || null,
        status: valor.status
      })
      .subscribe({
        next: () => {
          this.salvando = false;
          this.modalFormularioAberto = false;
          this.toastr.success('Aluno atualizado com sucesso.', 'Sucesso');
          this.limparFormulario();
          this.carregarAlunos();
        },
        error: () => {
          this.salvando = false;
          this.toastr.error('Não foi possível atualizar o aluno.', 'Erro');
        }
      });
  }

  editar(id: string): void {
    const aluno = this.alunos.find((item) => item.id === id);
    if (!aluno) {
      return;
    }

    this.alunosForm.patchValue({
      id: aluno.id,
      nome: aluno.nome,
      cpf: normalizeCpf(aluno.cpf),
      dataNascimento: aluno.dataNascimento,
      email: aluno.email ?? '',
      status: aluno.status
    });
    this.modalFormularioAberto = true;
  }

  abrirConfirmacaoExclusao(id: string): void {
    const aluno = this.alunos.find((item) => item.id === id);
    if (!aluno) {
      return;
    }

    this.alunoPendenteExclusao = {
      id: aluno.id,
      nome: aluno.nome
    };
  }

  cancelarExclusao(): void {
    if (this.removendo) {
      return;
    }

    this.alunoPendenteExclusao = null;
  }

  confirmarExclusao(): void {
    if (!this.alunoPendenteExclusao) {
      return;
    }

    this.removendo = true;
    const { id } = this.alunoPendenteExclusao;

    this.alunosService.remover(id).subscribe({
      next: () => {
        this.removendo = false;
        this.alunoPendenteExclusao = null;
        this.toastr.success('Aluno removido com sucesso.', 'Sucesso');
        if (this.alunosForm.controls.id.value === id) {
          this.limparFormulario();
        }
        this.carregarAlunos();
      },
      error: () => {
        this.removendo = false;
        this.toastr.error('Não foi possível remover o aluno.', 'Erro');
      }
    });
  }

  aplicarFiltro(): void {
    this.paginaAtual = 1;
    this.carregarAlunos();
  }

  limparFiltro(): void {
    this.filtroForm.reset({ nome: '' });
    this.paginaAtual = 1;
    this.carregarAlunos();
  }

  irParaPaginaAnterior(): void {
    if (this.paginaAtual <= 1 || this.carregando) {
      return;
    }

    this.paginaAtual -= 1;
    this.carregarAlunos();
  }

  irParaProximaPagina(): void {
    if (this.paginaAtual >= this.totalPaginas || this.carregando) {
      return;
    }

    this.paginaAtual += 1;
    this.carregarAlunos();
  }

  limparFormulario(): void {
    this.alunosForm.reset({
      id: '',
      nome: '',
      cpf: '',
      dataNascimento: '',
      email: '',
      status: StatusRegistro.Ativo
    });
  }

  private paraDataInput(data: string): string {
    return data.slice(0, 10);
  }

  private paraDataVisual(data: string): string {
    return new Date(data).toLocaleDateString('pt-BR');
  }

  private aplicarPaginacao(resposta: PaginacaoRespostaDto<unknown>): void {
    this.paginaAtual = resposta.page || 1;
    this.tamanhoPagina = resposta.pageSize || this.tamanhoPagina;
    this.totalRegistros = resposta.totalCount || 0;
    this.totalPaginas = Math.max(resposta.totalPages || 1, 1);
  }
}
