import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { NzMessageService } from "ng-zorro-antd/message";
import { GlobalService } from "src/app/service/global.service";
import { HttpService } from "../../service/http.service";
import { timer } from "rxjs";
import { take, map } from "rxjs/operators";
import { EventEmitter } from 'events';
@Component({
  selector: 'app-add-edit-operator',
  templateUrl: './add-edit-operator.component.html',
  styleUrls: ['./add-edit-operator.component.css']
})
export class AddEditOperatorComponent implements OnInit {

  addEnroller: FormGroup
  enrollerVoterlist: any = [];
  enrollerTableList: any = [];
  total_count: any
  globalPageSize: any;
  page = 1
  debounce: any
  checked: boolean = false;
  indeterminate: boolean = false;
  setOfCheckedId = new Set<number>();
  api_call_loader: any = {
    'onOk': false,
    'listLoader': false,
    'verifyOTP': false
  }
  searchValue: any;
  currentEnrollerData: any;
  controller = ['enroller', 'assembly', 'vote_count', 'area']
  otpBoxValue: any;
  count_value = 60;
  realCountertimer: any;
  currentEnrollerId: EventTarget
  isOtpSent: boolean = false
  isOtpVerified: boolean = false
  deviceData: any
  otpMethods = {
    'isOtpSent': false,
    'isOtpVerified': false,
    'isReset': false,
    'isOtpSectionHide': false
  }
  isResetActive = {
    'otp_actions': false
  }

  constructor(
    private fb: FormBuilder,
    private message: NzMessageService,
    public globalfunction: GlobalService,
    private http: HttpService,
    private ac: ActivatedRoute,
  ) { }

  ngOnInit(): void {

    this.listOfEnrollVoters();
    this.addEnroller = this.fb.group(
      {
        enroller: [null, [Validators.required]],
        assembly: [null],
        // , [Validators.required]
        vote_count: [null, [Validators.required, Validators.min(1), Validators.max(150)]],
        area: [null]
      });

    this.ac.queryParams.subscribe((param: any) => {
      if (param['id'] && param['name']) {
        let enroller = { id: param['id'], name: param['name'] }
        this.currentEnrollerId = param['id']
        console.log(this.currentEnrollerId);
        let data = {}
        data['id'] = this.currentEnrollerId
        this.http.getEnrollerData(data).subscribe((res: any) => {
          if (res?.success) {
            this.currentEnrollerData = res?.data[0]
            this.globalfunction.enrollerData.unshift(res?.data[0])
            this.addEnroller.get('enroller').patchValue(this.globalfunction.enrollerData[0])
            if (this.currentEnrollerData?.assembly[0]) {
              this.globalfunction.assemblyData.unshift(this.currentEnrollerData?.assembly[0])
              this.addEnroller.get('assembly').patchValue(this.globalfunction.assemblyData[0])
            }
          }
        })
      }
    })
  }

  listOfEnrollVoters() {
    this.api_call_loader['listLoader'] = true;
    let data = {
      'is_payment_recorded': false,
      'page': 1,
      'limit': 5
    }
    // let temp = this.globalfunction.globalEncryptionFunction(data)
    this.http.enrollVoterList(data).subscribe((res: any) => {
      this.enrollerTableList = res?.data;
      this.total_count = res?.total_count;
      this.api_call_loader['listLoader'] = false;
    }, error => {
      this.api_call_loader['listLoader'] = false;
    })
  }


  saveEnrollerData() {
    // this.enrollerTableList.push({id:11, name:this.addEnroller.get('currentEnrollers').value,vote:this.addEnroller.get('no_of_votes').value,area:'Raipur', time:'09:pm',createdAt:'23:pm'})
    this.api_call_loader['onOk'] = true;
    const sendData = this.addEnroller.value;
    let data = {}
    for (var i in this.controller) {
      if (this.addEnroller.get(this.controller[i]).value) {
        if (this.controller[i] == "enroller" || this.controller[i] == 'assembly') {
          data[this.controller[i]] = this.addEnroller.get(this.controller[i]).value?.id
        } else {
          data[this.controller[i]] = this.addEnroller.get(this.controller[i]).value
        }
      }
    }
    // let temp = this.globalfunction.globalEncryptionFunction(data)
    this.http.addVoterToList(data).subscribe((res: any) => {
      if (res?.success) {
        this.message.success(res?.message);
        this.api_call_loader['onOk'] = false;
        this.listOfEnrollVoters();
        this.addEnroller.reset()
      } else {
        this.message.error(res?.message);
        this.api_call_loader['onOk'] = false;
      }
    }, error => {
      this.api_call_loader['onOk'] = false;
    })
  }

  // getTableListEnroller(tableFilter?){

  // }


  getTableListEnroller(tableFilter?) { }

  refreshCheckedStatus(): void {
    const listOfEnabledData = this.enrollerTableList.filter(
      ({ disabled }) => !disabled
    );
    this.checked = listOfEnabledData.every(({ id }) =>
      this.setOfCheckedId.has(id)
    );
    this.indeterminate =
      listOfEnabledData.some(({ id }) => this.setOfCheckedId.has(id)) &&
      !this.checked;
  }

  onItemChecked(id: number, checked: boolean): void {
    this.updateCheckedSet(id, checked);
    this.refreshCheckedStatus();
  }

  onAllChecked(checked: boolean): void {
    this.enrollerTableList
      .filter(({ disabled }) => !disabled)
      .forEach(({ id }) => this.updateCheckedSet(id, checked));
    this.refreshCheckedStatus();
  }

  updateCheckedSet(id: number, checked: boolean): void {
    if (checked) {
      this.setOfCheckedId.add(id);
    } else {
      this.setOfCheckedId.delete(id);
    }
  }

  resetFilter() {
    this.searchValue = null;
    this.getTableListEnroller();
  }

  selectEnrollerMaster() {
    if (this.addEnroller.get('enroller').value?.assembly[0]) {
      // this.globalfunction.assemblyData.unshift(this.addEnroller.get('enroller').value?.assembly[0])
      this.globalfunction.assemblyData = []
      this.globalfunction.assemblyData.unshift(this.addEnroller.get('enroller').value?.assembly[0])
      this.addEnroller.get('assembly').patchValue(this.globalfunction.assemblyData[0])
    } else {
      this.globalfunction.assemblyData = []
      this.addEnroller.get('assembly').patchValue(null)
    }
  }


  onInputChange(event) {
    this.otpBoxValue = event;
  }

  getEnrollerOtp() {
    let data = {}
    data['mobile'] = this.addEnroller.get('enroller').value?.mobile
    this.http.getOtpForEnroller(data).subscribe((res: any) => {
      if (res?.success) {
        this.message.success(res?.message)
        this.otpMethods['isOtpSectionHide'] = true
        this.deviceData = res?.device_id
        this.setTimerFromStart();
        this.isOtpSent = true
      } else {
        this.isResetActive['otp_actions'] = true
        // this.addEnroller.reset()
        // this.message.error(res?.message)
      }
    })
  }

  verifyOTPFunction(event) {
    if (this.otpBoxValue.length < 6) {
      this.message.error("Please enter 6 digit OTP");
      return;
    }
    let data = new FormData();
    data.append("mobile", this.addEnroller.get('enroller').value.mobile);
    data.append("otp", this.otpBoxValue);
    data.append("device_id", this.deviceData)
    this.http.verifyOtpForEnroller(data).subscribe((res: any) => {
      if (res?.success) {
        this.message.success(res?.message)
        this.otpMethods['isOtpSectionHide'] = false
        this.addEnroller.reset();
        this.isOtpVerified = true
      } else {
        this.isResetActive['otp_actions'] = true
        this.message.error(res?.message)
      }
    })
  }

  setTimerFromStart() {
    this.count_value = 60;
    timer(0, 1000)
      .pipe(
        take(this.count_value),
        map(() => --this.count_value)
      )
      .subscribe((value) => {
        this.realCountertimer = value;
      });
  }

}
