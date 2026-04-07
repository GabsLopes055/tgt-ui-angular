import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserServiceStub {
  usuario = new Subject<any>();

  get user() {
    return {
      name: 'Gabriel Silva',
      email: 'gabriel@escolarai.com',
      documentId: '123.456.789-00',
    };
  }

  get role() {
    return 4; // ADMIN
  }
}
