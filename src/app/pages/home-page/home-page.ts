import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { HttpClient } from '@angular/common/http';
import { TransactionService } from '../../../../generated_openapi';

@Component({
  selector: 'app-home-page',
  imports: [],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage implements OnInit {
  public readonly http = inject(HttpClient);
  public readonly transactionService: TransactionService = inject(TransactionService);

  ngOnInit(): void {
    this.transactionService.getTransactions().subscribe(res => {
      console.log('res', res);
    });
  }
}
