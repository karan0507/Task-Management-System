import { Component, OnInit } from "@angular/core";
import { NzMessageService } from "ng-zorro-antd/message";
import { GlobalService } from "src/app/service/global.service";
import { HttpService } from "src/app/service/http.service";

@Component({
  selector: "app-enroller-votes",
  templateUrl: "./enroller-votes.component.html",
  styleUrls: ["./enroller-votes.component.css"],
})
export class EnrollerVotesComponent implements OnInit {
  searchValue: any;
  enrollersDataList: any;
  page = 1;
  globalPageSize = 30;
  total_count: any;
  activeData: any;
  api_calling_loader: any = {
    button: false,
    listLoader: false,
  };
  currentZone:any
  _currEnroller: any
  _currLoksabha : any
  _currDistrict : any
  _currAssembly : any
  _currCandidate : any
  constructor(private http: HttpService, private message: NzMessageService, public global:GlobalService) { }

  ngOnInit(): void {
    this.listOfEnrollVoters();
  }


  listOfEnrollVoters(tableFilter?) {
    if (this.api_calling_loader['listLoader']) { return; }
    let data = {}
    if (tableFilter) {
      this.page = tableFilter.pageIndex;
      this.globalPageSize = tableFilter.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    } else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if(this.searchValue){
      data['search'] = this.searchValue
    }
     if(this.currentZone){
       data['zone'] = this.currentZone
     }
     if(this._currLoksabha){
      data['loksabha'] = this._currLoksabha
     }
     if(this._currDistrict){
      data['district'] = this._currDistrict
     }
     if(this._currAssembly){
      data['assembly'] = this._currAssembly
     }
     if(this._currCandidate){
      data['candidate'] = this._currCandidate
     }
     if (this._currEnroller) {
      data['enroller'] = this._currEnroller
    }
    // let temp = this.global.globalEncryptionFunction(data)
    this.api_calling_loader['listLoader'] = true;
    this.http.enrollVoterList(data).subscribe((res: any) => {
      this.enrollersDataList = res?.data;
      this.total_count = res?.total_count;
      this.api_calling_loader['listLoader'] = false;
    }, error => {
      this.api_calling_loader['listLoader'] = false;
    })
  }

  // getEnrollersVotersList(tableFilter?) {
  //   // this.api_calling_loader["listLoader"] = true;
  //   let data = {};
  //   if(this.searchValue){
  //     data['search'] = this.searchValue
  //   }
  //   if (tableFilter) {
  //     this.page = tableFilter?.pageIndex;
  //     this.globalPageSize = tableFilter?.pageSize;
  //     data["page"] = tableFilter?.pageIndex;
  //     data["limit"] = tableFilter?.pageSize;
  //   } else {
  //     data["page"] = this.page;
  //     data["limit"] = this.globalPageSize;
  //   }
  //   // this.http.getEnrollersVotersList(data).subscribe((res: any) => {
  //   //   if (res?.success) {
  //   //   } else {
  //   //     this.message.error(res?.message);
  //   //   }
  //   // });
  // }

  resetFilter() {
    this._currLoksabha = null 
    this._currDistrict = null
    this._currAssembly = null
    this._currCandidate = null
    this.currentZone = null
    this.searchValue = null
    this._currEnroller = null
    this.page = 1
    this.listOfEnrollVoters();
  }

}
