
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cardapio } from '../../models/cardapio';
import { CardapioService } from '../../service/cardapio';

@Component({
  selector: 'app-cardapio',
  imports: [CommonModule],
  templateUrl: './cardapio.html',
  styleUrl: './cardapio.css',
})
export class CardapioComponent implements OnInit {

  cardapios: Cardapio[] = [];
  refeicoesDoDia: Cardapio[] = [];

  diaSelecionado = 'segunda';

  dias = [
    { dia_semana: 'segunda', letra: 'S', nome: 'Segunda-feira' },
    { dia_semana: 'terca', letra: 'T', nome: 'Terça-feira' },
    { dia_semana: 'quarta', letra: 'Q', nome: 'Quarta-feira' },
    { dia_semana: 'quinta', letra: 'Q', nome: 'Quinta-feira' },
    { dia_semana: 'sexta', letra: 'S', nome: 'Sexta-feira' },
  ];

  constructor(
    private cardapioService: CardapioService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cardapioService.obterCardapio().subscribe({
      next: (cardapios) => {
        this.cardapios = cardapios;
        this.atualizarRefeicoes();
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar cardápio:', erro);
      }
    });
  }

  selecionarDia(dia: string): void {
    this.diaSelecionado = dia;
    this.atualizarRefeicoes();
    this.cdr.detectChanges();
  }

  atualizarRefeicoes(): void {
    this.refeicoesDoDia = this.cardapios.filter(cardapio =>
      cardapio.dia_semana?.trim().toLowerCase() ===
      this.diaSelecionado.trim().toLowerCase()
    );
  }

  get diaAtual() {
    return this.dias.find(
      dia => dia.dia_semana === this.diaSelecionado
    );
  }
}
