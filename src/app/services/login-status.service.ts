import { Injectable } from '@angular/core';
import { Auth, onAuthStateChanged } from '@angular/fire/auth';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginStatusService {

  loggedIn = new BehaviorSubject<boolean>(false);
  loggedIn$ = this.loggedIn.asObservable();

  constructor(
    public auth: Auth,
  ) {
    onAuthStateChanged(this.auth, (user) => {
      if (user) {
        this.loggedIn.next(true)
      } else {
        this.loggedIn.next(false)
      }
    });

  }

  isLoggedIn(): boolean {
    return !!this.auth.currentUser
  }



}
