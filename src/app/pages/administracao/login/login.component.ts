import { Component, OnInit, inject } from '@angular/core';
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})


export class LoginComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  private auth: Auth = inject(Auth);

  loginForm = new FormGroup({
    email: new FormControl(''),
    password: new FormControl(''),
  });

  async signIn() {

    await signInWithEmailAndPassword(this.auth, this.loginForm.get('email')?.value as string, this.loginForm.get('password')?.value as string)
    .then((userCredential) => {
      // Signed in
      const user = userCredential.user;
      this.router.navigate(['/admin']);
      // ...
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
    });
  }

}
