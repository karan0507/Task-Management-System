import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NzMessageService } from "ng-zorro-antd/message";
import { GlobalService } from "src/app/service/global.service";
import { HttpService } from "../../service/http.service";

@Component({
  selector: "app-home-page",
  templateUrl: "./home-page.component.html",
  styleUrls: ["./home-page.component.css"],
})
export class HomePageComponent implements OnInit {
  addEnroller : FormGroup
  enrollerVoterlist;
  enrollerTableList : any = [{id:1, name:'shubham',vote:'3'},{id:2,name:'sufiyan',vote:'4'},{id:3,name:'',vote:''},{id:4,name:'',vote:''},{id:5,name:'',vote:''},{id:6,name:'',vote:''}];
  total_count : any
  globalPageSize : any;
  page = 1
  checked : boolean = false;
  indeterminate: boolean = false;
  setOfCheckedId = new Set<number>();
  api_call_loader: any = {
    'onOk': false,
    'listLoader':false
  }
  searchValue: any;
  globalAssembly: any;

  constructor(
    private fb: FormBuilder,
    private message: NzMessageService,
    public globalfunction: GlobalService,
    private http: HttpService
  ) {}

  ngOnInit(): void {
    
    this.listOfEnrollVoters();
    this.addEnroller = this.fb.group(
      {
        enroller : [null, [Validators.required]],
        assembly : [null, [Validators.required]],
        // , [Validators.required]
        vote_count:[null,[Validators.required, Validators.min(1)]],
        area:[null,[Validators.required]]
      });
      let modelName = 'Assembly'
      this.http.getGlobalMaster(modelName).subscribe((res: any)=>{
        console.log(res);
        this.globalAssembly = res?.data
      })
  }

  listOfEnrollVoters(){
    this.api_call_loader['listLoader'] = true;
    let data = {
      'is_payment_recorded': false,
      'page': 1,
      'size': 5
    }
    this.http.enrollVoterList(data).subscribe((res: any)=>{
      this.enrollerVoterlist = res?.data;
      this.total_count = res?.total_count;
      this.api_call_loader['listLoader'] = false;
    }, error=>{
      this.api_call_loader['listLoader'] = false;
    })
  }


  saveEnrollerData(){
    console.log(this.addEnroller.value);
    // this.enrollerTableList.push({id:11, name:this.addEnroller.get('currentEnrollers').value,vote:this.addEnroller.get('no_of_votes').value,area:'Raipur', time:'09:pm',createdAt:'23:pm'})
    this.api_call_loader['onOk']= true;
    const sendData = this.addEnroller.value;
    let data = new FormData();
    for (var i in sendData) {
          data.append(i, sendData[i]);
      }
    this.http.addVoterToList(data).subscribe((res: any)=>{
      if(res?.success){
        this.message.success(res?.message);
        this.api_call_loader['onOk']= false;
        this.listOfEnrollVoters();
        this.addEnroller.reset()
      } else {
        this.message.error(res?.message);
        this.api_call_loader['onOk']= false;
      }
    }, error=>{
      this.api_call_loader['onOk']= false;
    })
}

// getTableListEnroller(tableFilter?){
  
// }


  getTableListEnroller(tableFilter?) {}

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
  export() {}
}
