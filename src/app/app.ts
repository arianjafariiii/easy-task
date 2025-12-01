import { Component, Input } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './header/header';
import { User } from './user/user';
import { DUMMY_USERS } from './dummy-users';
import { Tasks } from './tasks/tasks';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, User, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  users = DUMMY_USERS
  userSelectedId ?:string;

  userOnClick(id: string){
    this.userSelectedId = id;
  }
  get selectedUser() {
    return this.users.find((user) => user.id === this.userSelectedId);
  }

  
}
