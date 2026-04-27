import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

private users = [
    { id: 1, name: 'John Doe', age: 30 },
    { id: 2, name: 'Jane Doe', age: 25 },
  ];

  findById(id: number) {
    const user =  this.users.find(user => user.id === id);
    return user;
  }

}
