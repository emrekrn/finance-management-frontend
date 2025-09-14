import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { Dialog } from 'primeng/dialog';
import { Button } from 'primeng/button';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  imports: [Dialog, Button],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  public readonly authService: AuthService = inject(AuthService);

  ngOnInit(): void {
    this.authService.initAuth();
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
