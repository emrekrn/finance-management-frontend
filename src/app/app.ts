import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Dialog } from 'primeng/dialog';
import { Button } from 'primeng/button';
import { AuthService } from './auth/auth.service';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/components/header/header';
import { HttpClient } from '@angular/common/http';
import { Navigation } from './shared/components/navigation/navigation';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-root',
  imports: [Dialog, Button, RouterOutlet, Header, Navigation, Toast],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [MessageService],
})
export class App implements OnInit {
  public readonly authService: AuthService = inject(AuthService);
  public readonly http: HttpClient = inject(HttpClient);

  ngOnInit(): void {
    this.authService.loadUser();
  }

  login(): void {
    this.authService.login();
  }
  logout(): void {
    this.authService.logout();
  }
  continueAsGuest(): void {
    this.authService.continueAsGuest();
  }
}
