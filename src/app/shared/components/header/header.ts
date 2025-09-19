import { Component, inject, OnInit } from '@angular/core';
import { MenuItem, MenuItemCommandEvent } from 'primeng/api';
import { Menubar } from 'primeng/menubar';
import { Avatar } from 'primeng/avatar';
import { Router } from '@angular/router';
import { ROUTES } from '../../enums';
import { Menu } from 'primeng/menu';
import { Button } from 'primeng/button';
import { AuthService } from '../../../auth/auth.service';

@Component({
  selector: 'app-header',
  imports: [Menubar, Avatar, Menu, Button],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {
  private readonly authService: AuthService = inject(AuthService);

  userMenu: MenuItem[] | undefined;

  ngOnInit() {
    this.userMenu = [
      {
        label: 'Logout',
        command: (event: MenuItemCommandEvent) => {
          console.log(event);
          this.authService.logout();
        },
      },
    ];
  }

  get isDarkMode() {
    return document.querySelector('html')?.classList.contains('my-app-dark');
  }

  toggleDarkMode() {
    const element = document.querySelector('html');
    element?.classList.toggle('my-app-dark');
  }
}
