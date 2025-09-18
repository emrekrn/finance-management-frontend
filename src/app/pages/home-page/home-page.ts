import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home-page',
  imports: [],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage implements OnInit {
  public readonly authService = inject(AuthService);
  public readonly http = inject(HttpClient);

  ngOnInit(): void {
    this.http.get('http://localhost:8080/budget').subscribe(res => {
      console.log('res', res);
    });
  }
}
