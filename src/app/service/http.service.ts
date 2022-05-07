import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { HttpErrorResponse, HttpParams } from "@angular/common/http";
import { ReplaySubject, fromEvent, Observable, merge, Observer} from "rxjs";
import { map } from "rxjs/operators";
// import { map } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class HttpService {
url = 'https://iycapi.dixitsir.com/'
  constructor(private http: HttpClient) { }

  public UserLoginSendOTP(data, end_point): any {
    const headers = new HttpHeaders();
    return this.http.post(this.url + end_point, data, { headers: headers });
  }

  // verify OTP
  public verifyOTPAPI(data, end_point): any {
    const headers = new HttpHeaders();
    return this.http.post(this.url + end_point, data, { headers: headers });
  }
  
  public  createOnline$() {
    return merge<boolean>(
      fromEvent(window, 'offline').pipe(map(() => false)),
      fromEvent(window, 'online').pipe(map(() => true)),
      new Observable((sub: Observer<boolean>) => {
        sub.next(navigator.onLine);
        sub.complete();
      })
      );
  }

  // verify User API
  public verifyUserAPI(data, end_point): any {
    const headers = new HttpHeaders();
    return this.http.post(this.url + end_point, data, { headers: headers });
  }

  // logout user
  public logoutUserAPI(end_point): any {
    const headers = new HttpHeaders();
    return this.http.get(this.url + end_point, { headers: headers });
  }
}
