import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {

  constructor() { }

  getDeviceType(){
    var mq = window.matchMedia( "(max-width: 720px)" );
    if (mq.matches) {
      return 'mobile';
    }
    else {
      return 'desktop';
    }
  }
}
