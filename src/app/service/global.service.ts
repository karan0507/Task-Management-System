import { Injectable } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { ReplaySubject } from 'rxjs';
import { HttpService } from './http.service';
import * as CryptoJS from 'crypto-js';
import { saveAs } from "file-saver";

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
  debounce :any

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
      if (res.size > 41) {
      this.message.success('File Exported');
      this.downloadFile(type, res);
      } else {
        this.message.error("No Report to download");
      }
      this.message.remove(generateloader);
      var downloadURL = window.URL.createObjectURL(res);
            var link = document.createElement('a');
            link.href = downloadURL;
            link.download = '' + '.' + '';
            link.click();
    }, error => {
      this.message.remove(generateloader);
    })
  }

  downloadFile(type, data){
    saveAs(data, `${type}.xlsx`);
  }

  searchStaticDataGlobalFunction(type,user,event){
    console.log(this.debounce);
    
    clearTimeout(this.debounce);
    this.debounce = setTimeout(() => {
    console.log(event.target.value)
    let  search_param = {
      "search_param" : event.target.value,
      "page": 1,
      "limit": 10
    }
    if(user == 'user'){
      this.globalMasterUser(type, search_param)
    } else if(user == 'master'){
      this.globalMasterFilter(type,search_param)
    }   
    }, 500);
  }


  globalMasterFilter(type, search_param?) {
    // let temp = this.globalEncryptionFunction(search_param)
    this.http.getGlobalMaster(type, search_param).subscribe((res: any) => {
      if (res?.data) {
        console.log(type);
        
        if (type == 'ZoneMaster') {
          this.zoneData = res?.data
          console.log(this.zoneData);
          
        } else if (type == 'District') {
          this.districtData = res?.data
        } else if (type == 'Assmebly') {
          this.assemblyData = res?.data
        } else if (type == 'LoksabhaMaster') {          
          this.loksabhaList = res?.data
          console.log(this.loksabhaList);

        }
      }
    })
  }

  globalMasterUser(type,search_param?) {
    // let temp = this.globalEncryptionFunction(search_param)
    this.http.getGlobalUser(type, search_param).subscribe((res: any) => {
      // return res?.data
     if(res?.success){
      if (type == 'Candidate') { 
        this.candidateData = res?.data
      } else if (type == 'Enroller') {
        this.enrollerData = res?.data
        console.log(this.enrollerData)
       }
     }
    })
  }

  globalEncryptionFunction(data){
    data = JSON.stringify(data)
    var key = "JDKWIFKDOWR29201KFOW92028FUDISO2"
    key = CryptoJS.enc.Utf8.parse(key);
    var iv = CryptoJS.lib.WordArray.random(16);
    var encrypted = CryptoJS.AES.encrypt(data, key, {
        iv: iv
    });
    var encrypted_data = iv.concat(encrypted.ciphertext).toString(CryptoJS.enc.Base64);
    var final_data = {
      "enrypted_data": encrypted_data
    }
    return final_data
  }


  globalDecryptFunction(encrypted_data){
    var key = "JDKWIFKDOWR29201KFOW92028FUDISO2"
    key = CryptoJS.enc.Utf8.parse(key);

    var ciphertext = CryptoJS.enc.Base64.parse(encrypted_data);

    // split IV and ciphertext
    var iv = ciphertext.clone();
    iv.sigBytes = 16;
    iv.clamp();
    ciphertext.words.splice(0, 4); // delete 4 words = 16 bytes
    ciphertext.sigBytes -= 16;
    
    // decryption
    var decrypted = CryptoJS.AES.decrypt({ciphertext: ciphertext}, key, {
        iv: iv
    });

    var decrypted_data = decrypted.toString(CryptoJS.enc.Utf8);
    return decrypted_data
  }
}
