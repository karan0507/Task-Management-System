import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from 'src/app/service/global.service';
import { HttpService } from 'src/app/service/http.service';

@Component({
  selector: 'app-payment-list',
  templateUrl: './payment-list.component.html',
  styleUrls: ['./payment-list.component.css']
})
export class PaymentListComponent implements OnInit {

  addEnroller : FormGroup
  enrollerslist : any = [{id:1,name:'Sufiyan'},{id:2,name:'Shubham'},{id:3,name:'Karan'}];
  enrollerTableList : any = [{id:1,name:''}];
  total_count : any
  globalPageSize = 30;
  page = 1
  checked : boolean = false;
  indeterminate: boolean = false;
  setOfCheckedId = new Set<number>();
  finalPayble : any
  selectedFilter = {
    'enroller': null,
    'zone': null,
    'loksabha ': null,
    'district': null,
    'assembly': null,
    'candidate': null,
  }
  api_call_loader: any = {
    'button': false,
    'listLoader':false
  }
  searchValue: any;
  checkedEnrollerList: any[] = [];

  constructor(private fb : FormBuilder, private message: NzMessageService,public globalfunction: GlobalService, private http: HttpService) { }

  ngOnInit(): void {
    this.listOfEnrollVoters();
    this.addEnroller = this.fb.group(
      {
        currentEnrollers : [null, [Validators.required]],
        no_of_votes:[null,[Validators.required, Validators.min(1)]],
        area:[null,[Validators.required]]
      })
      // debugger
  }

  listOfEnrollVoters(e?){
    if(this.api_call_loader['listLoader']){return;}
    this.enrollerTableList = [];
    if(e){
      this.page = e.pageIndex;
      this.globalPageSize = e.pageSize;
    } else {
      this.page = 1;
      this.globalPageSize = 30;
    }
    let data = {
      'is_payment_recorded': false,
      'page': 1,
      'limit': this.globalPageSize,
      'search_parm': this.searchValue ? this.searchValue : ''
    }

    const filter = this.selectedFilter;
    for (var i in filter) {
        if (filter[i]) {
          data[i] =  filter[i];
      }
    }

    // let temp = this.globalfunction.globalEncryptionFunction(data)
    this.api_call_loader['listLoader'] = true;
    this.http.enrollVoterList(data).subscribe((res: any)=>{
      this.enrollerTableList = res?.data;
      this.total_count = res?.total_count;
      this.api_call_loader['listLoader'] = false;
    }, error=>{
      this.api_call_loader['listLoader'] = false;
    })
  }

  saveEnrollerData(){
    this.enrollerTableList.push({id:11, name:this.addEnroller.get('currentEnrollers').value,vote:this.addEnroller.get('no_of_votes').value,area:'Raipur', time:'09:pm',createdAt:'23:pm'})
    this.addEnroller.reset()

// this.http.addEnrollerData().subscribe((res : any)=>{
//   if(res?.success){
//     this.addEnroller.reset()
//   }
// })
}

getTableListEnroller(tableFilter?){
  
}


refreshCheckedStatus(): void {
  const listOfEnabledData = this.enrollerTableList.filter(({ disabled }) => !disabled);
  this.checked = listOfEnabledData.every(({ id }) => this.setOfCheckedId.has(id));
  this.indeterminate = listOfEnabledData.some(({ id }) => this.setOfCheckedId.has(id)) && !this.checked;
  console.log(this.indeterminate);
}

onItemChecked(id: number, checked: boolean): void {
  console.log(id, this.setOfCheckedId);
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
  console.log(id);
  if (checked) {
        this.setOfCheckedId.add(id);
  } else {
        this.setOfCheckedId.delete(id);
  } 
  this.totalPayableAmount = 0;
  this.setOfCheckedId.forEach((ele)=>{
    console.log(ele);
    this.enrollerTableList.forEach(element => {
      if(element.id == ele){
        // storeData.push(element);
        this.totalPayableAmount += element?.vote_count * 50;
        // runningValue = runningValue + element?.vote_count * 50 ;
        // totalSum = element?.vote_count + totalSum
      }
    });
  })
  this.checkedEnrollerList = Array.from(this.setOfCheckedId)
}

resetFilter() {
  this.selectedFilter = {
    'enroller': null,
    'zone': null,
    'loksabha ': null,
    'district': null,
    'assembly': null,
    'candidate': null,
  }
  this.searchValue = '';
  this.page = 1;

  this.listOfEnrollVoters();
}

totalPayableAmount: number = 0;

onClickShowCommissionTotal(){
  console.log(this.setOfCheckedId);
  // alert('Before selection');
  // alert('After selection');
  let data = {
    'payement_votes': this.checkedEnrollerList.toString()
  }
  // return;
  // let temp = this.globalfunction.globalEncryptionFunction(data)
  this.http.paymentOnCommission(data).subscribe((res: any)=>{
  if(res?.success){
    // message
    this.message.success(res?.message);
    this.listOfEnrollVoters();
  } else {
    this.message.error(res?.message);
  }
  })
}

export() {}

}

