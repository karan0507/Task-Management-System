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
  enrollerTableList : any = [{id:1, name:'shubham',vote:'3'},{id:2,name:'sufiyan',vote:'4'},{id:3,name:'',vote:''},{id:4,name:'',vote:''},{id:5,name:'',vote:''},{id:6,name:'',vote:''}];
  total_count : any
  globalPageSize = 30;
  page = 1
  checked : boolean = false;
  indeterminate: boolean = false;
  setOfCheckedId = new Set<number>();
  finalPayble : any
  api_call_loader: any = {
    'button': false,
    'listLoader':false
  }
  searchValue: any;

  constructor(private fb : FormBuilder, private message: NzMessageService,public globalfunction: GlobalService, private http: HttpService) { }

  ngOnInit(): void {
    this.addEnroller = this.fb.group(
      {
        currentEnrollers : [null, [Validators.required]],
        no_of_votes:[null,[Validators.required, Validators.min(1)]],
        area:[null,[Validators.required]]
      })
      // debugger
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
export() {}

}

