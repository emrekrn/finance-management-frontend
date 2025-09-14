import {
  computed,
  inject,
  Injectable,
  signal,
  Signal,
  WritableSignal,
} from '@angular/core';
import { LoginResponse, OidcSecurityService } from 'angular-auth-oidc-client';
import { User } from '../shared/models/User';
import { ACC_TYPE } from '../shared/enums';
import { CognitoToken } from '../shared/models/CognitoToken';
import { jwtDecode } from 'jwt-decode';
import { filter } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly user: WritableSignal<User | null> = signal(null);

  public readonly isAuthenticated: Signal<boolean> = computed(
    () => !!this.user()
  );
  public readonly username: Signal<string | null> = computed(
    () => this.user()?.username ?? null
  );
  public readonly accTypes: Signal<ACC_TYPE[]> = computed(
    () => this.user()?.accTypes ?? []
  );

  public readonly isAdmin: Signal<boolean> = computed(() =>
    this.accTypes().includes(ACC_TYPE.ADMIN)
  );
  public readonly isPremium: Signal<boolean> = computed(() =>
    this.accTypes().includes(ACC_TYPE.PREMIUM)
  );
  public readonly isFreemium: Signal<boolean> = computed(() =>
    this.accTypes().includes(ACC_TYPE.FREEMIUM)
  );
  public readonly isGuest: Signal<boolean> = computed(() =>
    this.accTypes().includes(ACC_TYPE.GUEST)
  );

  private readonly oidcSecurityService: OidcSecurityService =
    inject(OidcSecurityService);

  public initAuth(): void {
    this.oidcSecurityService
      .checkAuth()
      .subscribe((loginResponse: LoginResponse) => {
        console.log(loginResponse);
        if (loginResponse) {
          this.loadUser();
        }
      });
  }

  login(): void {
    this.oidcSecurityService.authorize();
  }

  logout() {
    console.log('isGuest', this.isGuest());
    if (this.isGuest()) {
      this.user.set(null);
    } else {
      this.oidcSecurityService.logoff().subscribe();
    }
  }

  continueAsGuest() {
    console.log(ACC_TYPE.GUEST);
    this.user.set({
      username: 'guest',
      accTypes: [ACC_TYPE.GUEST],
    } as User);
  }

  extractUserData = (token: CognitoToken): User => ({
    username: token['username' as keyof typeof token] as string,
    accTypes: token['cognito:groups'],
  });

  loadUser() {
    this.oidcSecurityService
      .getAccessToken()
      .pipe(filter(Boolean))
      .subscribe((token) => {
        console.log(token);
        this.user.set(this.extractUserData(jwtDecode(token)));
      });
  }
}
