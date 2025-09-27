import { Component, HostListener, OnInit } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { LoginStatusService } from 'src/app/services/login-status.service';

@Component({
  selector: 'app-cabecalho',
  templateUrl: './cabecalho.component.html',
  styleUrls: ['./cabecalho.component.css']
})
export class CabecalhoComponent implements OnInit {

  logged: Observable<boolean>;
  screenWidth: number;

  constructor(
    private auth: Auth,
    private router : Router,
    private loginStatus: LoginStatusService
  ) {
    this.logged = this.loginStatus.loggedIn$;
    this.screenWidth = window.innerWidth;
  }


  ngOnInit(): void {
  }

  @HostListener('window:resize', ['$event'])
  getScreenSize(event?: Event): void {
    this.screenWidth = window.innerWidth;
  }

  getSizeForIcon(): number {
    return this.screenWidth > 438 ? 40 : 30;
  }

  titulo = "LGPD Guide for Educators";

  logout() {
    this.auth.signOut().then(() => {
        this.router.navigate(['/login'])
      }
    )
  }



}
