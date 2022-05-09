import { Injectable } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { ReplaySubject } from 'rxjs';
import { HttpService } from './http.service';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {
  zoneData: any = []
  districtData: any = []
  assemblyData: any = []
  candidateData: any = []
  loksabhaList: any = []
  enrollerData : any = []
  constructor(public message: NzMessageService, public http: HttpService) { }

  public globalUserData = new ReplaySubject<any>();

  sendUserData(data: any) {
    this.globalUserData.next(data);
  }

  getDeviceType() {
    var mq = window.matchMedia("(max-width: 720px)");
    if (mq.matches) {
      return 'mobile';
    }
    else {
      return 'desktop';
    }
  }

  amountFromatterFunctionForHO(value) {
    var val: any
    val = Math.abs(value)
    if (val >= 10000000) {
      val = (val / 10000000).toFixed(2) + (' Cr');
    } else if (val >= 100000) {
      val = (val / 100000).toFixed(2) + (' Lacs');
    } else if (val >= 1000) {
      val = (val / 1000).toFixed(2) + (' Thousand');
    }
    if (typeof val == 'string') {
    } else {
      val = val.toFixed(2)
    }
    return val;
  }

  checkBrowserType() {
    if ((navigator.userAgent.indexOf("Opera") || navigator.userAgent.indexOf('OPR')) != -1) {
      return 'Opera'
    } else if (navigator.userAgent.indexOf("Chrome") != -1) {
      return 'Chrome'
    } else if (navigator.userAgent.indexOf("Safari") != -1) {
      return 'Safari'
    } else if (navigator.userAgent.indexOf("Firefox") != -1) {
      return 'Firefox'
    } else {
      return 'IE'
    }
  }

  export(type) {
    const generateloader = this.message.loading('Generating File..', { nzDuration: 0 }).messageId;
    this.http.exportMaster(type).subscribe((res: any) => {
      this.message.success('File Exported');
      this.message.remove(generateloader);
    }, error => {
      this.message.remove(generateloader);
    })
  }

  globalMasterFilter(type) {
    this.http.getGlobalMaster(type).subscribe((res: any) => {
      if (res?.data) {
        if (type == 'Zone') {
          this.zoneData = res?.data
        } else if (type == 'District') {
          this.districtData = res?.data
        }
        else if ('Assmebly') {
          this.assemblyData = res?.data
        } else if ('Loksabha') {
          this.loksabhaList = res?.data
        }
      }
    })
  }

  globalMasterUser(type) {
    this.http.getGlobalUser(type).subscribe((res: any) => {
      // return res?.data
     if(res?.success){
      if (type == 'Candidate') { 
        this.candidateData = res?.data
      } else if (type == 'Enroller') {
        this.enrollerData = res?.data
       }
     }
    })
  }
}
