import { Injectable } from '@angular/core';
import { ReplaySubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {

  constructor() { }

  public globalUserData = new ReplaySubject<any>();
  
  sendUserData(data:any){
    this.globalUserData.next(data);
  }

  getDeviceType(){
    var mq = window.matchMedia( "(max-width: 720px)" );
    if (mq.matches) {
      return 'mobile';
    }
    else {
      return 'desktop';
    }
  }

  checkBrowserType(){
    if((navigator.userAgent.indexOf("Opera") || navigator.userAgent.indexOf('OPR')) != -1 ) {
      return 'Opera'
    }else if(navigator.userAgent.indexOf("Chrome") != -1 ){
      return 'Chrome'
    }else if(navigator.userAgent.indexOf("Safari") != -1){
      return 'Safari'
    }else if(navigator.userAgent.indexOf("Firefox") != -1 ) {
      return 'Firefox'
    }else{
      return 'IE'
    }
  }
}
