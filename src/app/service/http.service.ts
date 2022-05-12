import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { HttpErrorResponse, HttpParams } from "@angular/common/http";
import { ReplaySubject, fromEvent, Observable, merge, Observer } from "rxjs";
import { map } from "rxjs/operators";
// import { map } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  globalUserPermissionsData = new ReplaySubject<any>();
  // https://api.chatiyc.com/admin
  url = 'https://iycapi.dixitsir.com/'
  // url = 'http://localhost:8000/'

  // url = this.valueFunction()

      // valueFunction(){
      // var dynamic_url;

      // if (location.origin == 'https://apifront.chatiyc.com') {
      //       dynamic_url = 'https://api.chatiyc.com/admin/'
      // } else if(location.origin == 'http://iycfront.dixitsir.com/'){
      //       dynamic_url = 'https://iycapi.dixitsir.com/'
      // }
      // return dynamic_url
      // }
      
  constructor(private http: HttpClient) { }

  public setPermissionValue(data): any {
    this.globalUserPermissionsData.next(data);
  }

  public UserLoginSendOTP(data, end_point): any {
    const headers = new HttpHeaders();
    return this.http.post(this.url + end_point, data, { headers: headers });
  }

  // verify OTP
  public verifyOTPAPI(data, end_point): any {
    const headers = new HttpHeaders();
    return this.http.post(this.url + end_point, data, { headers: headers });
  }

  public createOnline$() {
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
  public verifyUserAPI(end_point): any {
    return this.http.get(this.url + end_point);
  }

  // logout user
  public logoutUserAPI(end_point): any {
    const headers = new HttpHeaders();
    return this.http.get(this.url + end_point, { headers: headers });
  }

  public enrollVoterList(toggle) {
    // votes/get-enroller-votes-list?is_payment_recorded=true
    return this.http.get(this.url + `votes/get-enroller-votes-list`, { params: toggle });
  }

  public addVoterToList(data) {
    return this.http.post(this.url + `votes/add-enroller-votes`, data);
  }

  public getGlobalMaster(data, search_param?) {
    return this.http.get(this.url + `master/get-global-master/${data}`, {params: search_param});
    // master/get-global-master/:modelname
  }
  public vouchersList(data) {
    return this.http.get(this.url + 'account/get-account-list', { params: data })
  }

  public getGlobalUser(user, data?) {
    return this.http.get(this.url + 'users/get-global-user/' + user, {params: data})
  }

  public paymentOnCommission(data){
    return this.http.post(this.url + `votes/payment-enroller-votes`, data);
    // votes/payment-enroller-votes
  }
  // votes/add-enroller-votes
  public addEditVoucher(data) {
    return this.http.post(this.url + 'account/add-account', data)
  }

  public addEnroller(data) {
    return this.http.post(this.url + 'users/add-enroller', data)
  }

  public exportMaster(type){
    return this.http.get(this.url + 'account/export/'+ type,{responseType: 'blob' })
  }

  public addExpenseLedger(type, data){
    return this.http.post(this.url + 'account/add-'+ type + '-type', data)
  }

  public deleteAccount(id){
    return this.http.delete(this.url + 'account/delete-account/'+id)
  }

  public logout(){
    return this.http.get(this.url + 'users/auth/logout-user')
  }

  public getEnrollerData(data){
    console.log(data);
    
    return this.http.get(this.url + 'users/get-global-user/Enroller', {params:data})
  }

  public editEnrollerData(data){
    return this.http.put(this.url + 'users/edit-enroller/' , data)
  }

  public getOtpForEnroller(data){
    return this.http.post(this.url + 'users/iyc/send-otp', data)
  }

  public verifyOtpForEnroller(data){
    return this.http.post(this.url + 'users/iyc/verify-otp', data)
  }

  public dashboardAPI1(){
    return this.http.get(this.url + '')
  }

  public dashboardAPI2(){
    return this.http.get(this.url + '')
  }

  public dashboardAPI3(){
    return this.http.get(this.url + '')
  }
  
  public dashboardAPI4(){
    return this.http.get(this.url + '')
  }

  public dashboardAPI5(){
    return this.http.get(this.url + '')
  }
}
