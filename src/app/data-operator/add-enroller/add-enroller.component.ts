import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/service/http.service';

@Component({
  selector: 'app-add-enroller',
  templateUrl: './add-enroller.component.html',
  styleUrls: ['./add-enroller.component.css']
})
export class AddEnrollerComponent implements OnInit {
  addEnroller: FormGroup
  districtList: any = [];
  candidateList: any = [];
  assembly: any = [];
  api_calling_loader: any = {
    button2: false,
    button1: false
  }
  contoller = ['name', 'district', 'candidate', 'assembly', 'area', 'commission_per_vote', 'commission_percentage', 'mobile']
  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private router: Router) { }

  ngOnInit(): void {
    this.addEnroller = this.fb.group({
      name: [null, [Validators.required, Validators.pattern("[a-zA-Z][a-zA-Z ]+")]],
      district: [null, [Validators.required]],
      candidate: [null, [Validators.required]],
      assembly: [null, [Validators.required]],
      area: [null, [Validators.required]],
      commission_per_vote: [null, [Validators.required]],
      commission_percentage: [null, [Validators.required]],
      mobile: [null, [Validators.required, Validators.pattern('^[7-9][0-9]{9}$')]],
    })
  }

  getMasterListData(type) {
    if (type == 'district') {
      this.http.getGlobalMaster('District').subscribe((res: any) => {
        if (res?.success) {
          this.districtList = res?.data
        }
      })
    } else if (type == 'assembly') {
      this.http.getGlobalMaster('Assembly').subscribe((res: any) => {
        if (res?.success) {
          this.assembly = res?.data
        }
      })
    } else if (type == 'candidate') {
      this.http.getGlobalUser('Candidate').subscribe((res: any) => {
        if (res?.success) {
          this.candidateList = res?.data
        }
      })
    }
  }

  submitEnroller(type) {
    let data = {}
    for (let i in this.contoller) {
     data[this.contoller[i]] = this.addEnroller.get(this.contoller[i]).value
    }
    console.log(data);
    
    // if (type == 'save') {
    //   this.http.addEnroller(data).subscribe((res: any) => {
    //     if (res?.success) {

    //     }
    //   })
    // } else {

    // }
  }
}
