import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Guardservice {
  getToken(): string | null {
    return localStorage.getItem('token');
  }

isTokenValid(): boolean {
  const token = this.getToken();
  if (!token) return false;
  const payload = JSON.parse(atob(token.split('.')[1]));
  return (Math.floor(Date.now() / 1000)) < payload.exp;
}

getRole(): string | null {
  const token = this.getToken();
  if (!token) return null;
  const payload = JSON.parse(atob(token.split('.')[1]));
  return payload.role || null;
}
}
