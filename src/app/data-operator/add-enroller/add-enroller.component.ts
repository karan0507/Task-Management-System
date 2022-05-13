import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { BehaviorSubject } from 'rxjs';
import { GlobalService } from 'src/app/service/global.service';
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

  searchChange$ = new BehaviorSubject('');
  optionList: string[] = [];
  selectedUser?: string;
  isLoading = false;
  isEdit : boolean = false;
currenEnrollerId : any
  contoller = ['name', 'district', 'candidate', 'assembly', 'area', 'commission_per_vote', 'commission_percentage', 'mobile']
  userType : boolean;
  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private router: Router,
    private ac:ActivatedRoute, private location: Location, public global : GlobalService) { }

  ngOnInit(): void {
    this.addEnroller = this.fb.group({
      name: [null, [Validators.required, Validators.pattern("[a-zA-Z][a-zA-Z ]+")]],
      district: [null],
      candidate: [null],
      assembly: [null],
      area: [null],
      commission_per_vote: [null],
      commission_percentage: [null],
      mobile: [null, [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],
    })
    this.ac.queryParams.subscribe((params : any)=>{
      if(params['id']){
        this.isEdit = true
        this.currenEnrollerId = params['id']
        this.getEnrollerData()
      }
    })

    var permissions = JSON.parse(localStorage.getItem('iyc_user_data')).data?.user_type?.name;
    if(JSON.parse(localStorage.getItem('iyc_user_data')).data?.user_type?.name == 'Data Operator'){
      this.userType = false
    }else{ this.userType = true}
    // console.log(permissions);
  }

  getEnrollerData(){
    let data={ id : this.currenEnrollerId}
    this.http.getEnrollerData(data).subscribe((res:any)=>{
      if(res?.success){
        for (let i in this.contoller) {
          console.log(this.contoller[i], (res?.data[0][this.contoller[i]]));
          
          if (this.contoller[i] == 'assembly' && this.addEnroller.get(this.contoller[i]).value) {
            this.addEnroller.get(this.contoller[i]).patchValue((this.addEnroller.get(this.contoller[i]).value))
          } else if (res?.data[0][this.contoller[i]]) {
            console.log('In add controller');
            
            this.addEnroller.get(this.contoller[i]).patchValue(res?.data[0][this.contoller[i]])
          }
         
          
        }
        console.log(this.addEnroller.value);
        
      }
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
      if (this.contoller[i] == 'assembly' && this.addEnroller.get(this.contoller[i]).value) {
        data[this.contoller[i]] = (this.addEnroller.get(this.contoller[i]).value.toString())
      } else if (this.addEnroller.get(this.contoller[i]).value) {
        data[this.contoller[i]] = this.addEnroller.get(this.contoller[i]).value
      }
    }
    if (type == 'save') {
      this.api_calling_loader['button2'] = true
      // data = this.global.globalEncryptionFunction(data)
      let temp = this.isEdit ? this.http.editEnrollerData(this.currenEnrollerId, data) : this.http.addEnroller(data)
      temp.subscribe((res: any) => {
        if (res?.success) {
          this.api_calling_loader['button2'] = false
          this.message.success(res?.message)
          // this.location.back()
          let url = (this.router.url.split("?")[0]).toString()
          console.log(url,'');
          
          if (url == '/data-operator/home/add-enroller') {
            this.router.navigate(["/data-operator/home"], { queryParams: { id: res?.data?.id, name:res?.data?.name } })
          }else  if (url == '/data-operator/home/edit-enroller') {
            this.router.navigate(["/data-operator/home"], { queryParams: { id: res?.data?.id, name:res?.data?.name } })
          } else if (url == '/enroller/enroller-list') {
            this.message.success(res?.message)
            this.router.navigateByUrl("/enroller")
          }else if(url == '/enroller/edit-enroller'){
            this.message.success(res?.message)
            this.router.navigateByUrl("/enroller")
          }else {
            alert('Wrong url')
          }
          // this.router.navigateByUrl("/data-operator/home");
        } else {
          this.message.error(res?.message)
          this.api_calling_loader['button2'] = false
          
        }
      }, error => {
        this.api_calling_loader['button2'] = false
      })
    } else {
      this.api_calling_loader['button1'] = true
      this.http.addEnroller(data).subscribe((res: any) => {
        if (res?.success) {
          this.api_calling_loader['button1'] = false
          this.message.success(res?.message)
          this.addEnroller.reset()
        } else {
          this.api_calling_loader['button1'] = false
          this.message.error(res?.message)
        }
      }, error => {
        this.api_calling_loader['button1'] = false
      })
    }
  }

  onSearch(value: string): void {
    this.isLoading = true;
    this.searchChange$.next(value);
  }

}
