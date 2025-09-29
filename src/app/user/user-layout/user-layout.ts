import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-user-layout',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './user-layout.html',
  styleUrl: './user-layout.css'
})
export class UserLayout {
  
  constructor(private router : Router){}// //Injects Angular Router to enable navigation
  
  //Retrieves the JWT token from localStorage
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  //Decodes the JWT token payload and returns the FullName
  getName(): string | null {
    const token = this.getToken();
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.FullName || null;
  }

  //Decodes the JWT token payload and returns the email
  getEmail(): string | null {
    const token = this.getToken();
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.Email || null;
  }

  userName: any = this.getName();
  email: any = this.getEmail();
  date: Date = new Date();
  
//Clears both localStorage and sessionStorage,then navigates the user
logout() {
    localStorage.clear();
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
}
