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
  constructor(private http: HttpService, private message: NzMessageService, public global:GlobalService) { }

  ngOnInit(): void {
    this.listOfEnrollVoters();
  }


  listOfEnrollVoters(e?) {
    if (this.api_calling_loader['listLoader']) { return; }
    console.log(e);
    if (e) {
      this.page = e.pageIndex;
      this.globalPageSize = e.pageSize;
    } else {
      this.page = 1;
      this.globalPageSize = 30;
    }
    let data = {
      'is_payment_recorded': true,
      'page': this.page,
      'size': this.globalPageSize,
      'search_parm': this.searchValue ? this.searchValue : ''
    }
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
    this.searchValue = '';
    this.page = 1;
    this.listOfEnrollVoters();
  }

}
