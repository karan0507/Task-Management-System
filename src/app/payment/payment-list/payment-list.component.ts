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
  enrollerTableList : any = [
    {"id":"1","enroller": "Karan Gandhi", "assembly":"85-RAMANUJGANJ (ST)","area": "RajGardh", "votes": 25, "commision": 120, "commision_percentage": 30, "created_at": "May 8th 10:23", "payment_at": "May 8th 11:40"},
    {"id":"2","enroller": "Shubham S", "assembly":"139-ABHANPUR","area": "200-RAIPUR RURAL", "votes": 25, "commision": 120, "commision_percentage": 30, "created_at": "May 8th 10:23", "payment_at": "May 8th 11:40"},
    {"id":"3","enroller": "Sufiyan S", "assembly":"141-DHARSIWA","area": "RajGardh", "votes": 25, "commision": 120, "commision_percentage": 30, "created_at": "May 8th 10:23", "payment_at": "May 8th 11:40"},
    {"id":"4","enroller": "Ajmal M", "assembly":"80-SANJARI BALOD","area": "RajGardh", "votes": 25, "commision": 120, "commision_percentage": 30, "created_at": "May 8th 10:23", "payment_at": "May 8th 11:40"},
  ];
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

