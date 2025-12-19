import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private Url = 'https://6940da5b993d68afba6d3416.mockapi.io/';
  constructor(private http: HttpClient) {}

  getusers(): Observable<any> {
    return this.http.get(this.Url + 'user');
  }

  addusers(userdata: any): Observable<any> {
    return this.http.post(this.Url + 'user', userdata);
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(this.Url + 'user/' + id);
  }

  getUserById(id: string): Observable<any> {
    return this.http.get(this.Url + 'user/' + id);
  }

  updateUser(id: string, data: any): Observable<any> {
    return this.http.put(this.Url + 'user/' + id, data);
  }
}
