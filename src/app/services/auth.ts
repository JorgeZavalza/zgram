import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export class Auth {
  register(user: any) {
    console.log('Register user:', user);

    localStorage.setItem('user', JSON.stringify(user));
  }

  login(credentials: any): boolean {
    const savedUser = localStorage.getItem('user');

    if (!savedUser) {
      return false;
    }

    const parsedUser = JSON.parse(savedUser);

    return (
      parsedUser.email === credentials.email &&
      parsedUser.password === credentials.password
    );
  }
}
