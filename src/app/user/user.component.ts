import { Component } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';
import { NgFor } from '@angular/common';  // <-- import NgFor directive

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [NgFor],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
 users = DUMMY_USERS;

  // Select a user (example: first one)
  // selectedUser = this.users[0];

  // getUserImg(): string {
  //   return 'assets/users/' + this.selectedUser.avatar;
  // }
}
