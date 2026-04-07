import { Component, Input } from '@angular/core';
import { NgStyle } from '@angular/common';
import { CardNumberPipe } from '../pipes/card-number/card-number.pipe';
import { MouthCardPipe } from '../pipes/mouth-card/mouth-card.pipe';

@Component({
  selector: 'tgt-credit-card-view',
  standalone: true,
  templateUrl: './credit-card-view.component.html',
  styleUrl: './credit-card-view.component.scss',
  imports: [NgStyle, CardNumberPipe, MouthCardPipe],
})
export class CreditCardViewComponent {
  @Input() cartao: any = {
    cardNumber: '5445 8211 7845 1234',
    cardMouth: '20/10/2025',
    cardName: 'Jonathan L M Souza',
    cardCvv: '306',
    empresaId: 10,
  };
}
