import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { NzMessageService } from "ng-zorro-antd/message";
import { GlobalService } from "src/app/service/global.service";
import { HttpService } from "../../service/http.service";

@Component({
  selector: "app-home-page",
  templateUrl: "./home-page.component.html",
  styleUrls: ["./home-page.component.css"],
})
export class HomePageComponent implements OnInit {
  addEnroller: FormGroup
  enrollerVoterlist : any =[];
  enrollerTableList: any = [];
  total_count: any
  globalPageSize: any;
  page = 1
  debounce : any
  checked: boolean = false;
  indeterminate: boolean = false;
  setOfCheckedId = new Set<number>();
  api_call_loader: any = {
    'onOk': false,
    'listLoader': false
  }
  searchValue: any;
  globalAssembly: any;
  controller = ['enroller', 'assembly', 'vote_count', 'area']
  constructor(
    private fb: FormBuilder,
    private message: NzMessageService,
    public globalfunction: GlobalService,
    private http: HttpService,
    private ac:ActivatedRoute,
  ) { }

  ngOnInit(): void {

    this.listOfEnrollVoters();
    this.addEnroller = this.fb.group(
      {
        enroller: [null, [Validators.required]],
        assembly: [null],
        // , [Validators.required]
        vote_count: [null, [Validators.required, Validators.min(1)]],
        area: [null]
      });
   this.getAssemblyMaster()
   this.ac.queryParams.subscribe((param : any)=>{
    if(param['id'] && param['name']){
      let enroller = {id : param['id'], name : param['name']}
      this.globalfunction.enrollerData.push(enroller)
      this.addEnroller.get('enroller').patchValue(this.globalfunction.enrollerData[0])
    }
  })
  }

  getAssemblyMaster(){
    let modelName = 'Assembly'
    this.globalfunction.globalEncryptionFunction({"page": 10})
    this.http.getGlobalMaster(modelName).subscribe((res: any) => {
      this.globalAssembly = res?.data
    })
  }

  listOfEnrollVoters() {
    this.api_call_loader['listLoader'] = true;
    let data = {
      'is_payment_recorded': false,
      'page': 1,
      'limit': 5
    }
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
        if (this.controller[i] == "enroller") {
          data[this.controller[i]] = this.addEnroller.get(this.controller[i]).value?.id
        } else {
          data[this.controller[i]] = this.addEnroller.get(this.controller[i]).value
        }
      }
    }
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
    if(this.addEnroller.get('enroller').value?.assembly[0]){
      // this.globalfunction.assemblyData.unshift(this.addEnroller.get('enroller').value?.assembly[0])
      this.globalfunction.assemblyData = []
      this.globalfunction.assemblyData.push(this.addEnroller.get('enroller').value?.assembly[0])
      this.addEnroller.get('assembly').patchValue(this.globalfunction.assemblyData[0])
    }else{
      this.globalfunction.assemblyData = []
      this.addEnroller.get('assembly').patchValue(null)
    }
  }


  // searchStaticDataGlobalFunction(event){
  //   clearTimeout(this.debounce);
  //   this.debounce = setTimeout(() => {
  //   console.log(event.target.value)
  //   var  search_param = {
  //     "search_param" : event.target.value,
  //     "page": 1,
  //     "limit": 10
  //   }
  //   this.globalfunction.globalMasterUser("Enroller", search_param)
  //   }, 500);
  // }

}
