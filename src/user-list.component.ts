import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {

  users: any[] = [];
  filteredUsers: any[] = [];
  searchText: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getUsers();
  }

  // ❌ No error handling
  // ❌ Direct API URL hardcoded
  getUsers() {
    this.http.get('https://jsonplaceholder.typicode.com/users')
      .subscribe((res: any) => {
        this.users = res;
        this.filteredUsers = res;
      });
  }

  // ❌ Inefficient filtering (runs on every keypress without debounce)
  searchUser() {
    this.filteredUsers = this.users.filter(u =>
      u.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // ❌ Direct mutation (could cause issues)
  deleteUser(index: number) {
    this.users.splice(index, 1);
    this.filteredUsers = this.users;
  }

  // ❌ Console log left in production
  selectUser(user: any) {
    console.log('Selected user:', user);
  }
}
