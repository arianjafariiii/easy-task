import { Component, Input, Output, EventEmitter} from '@angular/core';

import { DUMMY_USERS } from '../dummy-users';
import { required } from '@angular/forms/signals';
import { UserType } from './user.model';
import { Card } from '../share/card/card';



@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input({required: true}) user!: UserType;
  @Input({required: true}) selected!: boolean;
  @Output() select = new EventEmitter();


  get imagePath(){
    return 'assets/users/' + this.user.avatar;
  }
  onUserClick() {
    this.select.emit(this.user.id);
  }
}
