import { Component, OnInit } from "@angular/core";
import { NzMessageService } from "ng-zorro-antd/message";
import { HttpService } from "src/app/service/http.service";

@Component({
  selector: "app-enroller-votes",
  templateUrl: "./enroller-votes.component.html",
  styleUrls: ["./enroller-votes.component.css"],
})
export class EnrollerVotesComponent implements OnInit {
  searchValue: any;
  enrollersDataList: any = [
    {"enroller": "Karan Gandhi", "assembly":"85-RAMANUJGANJ (ST)","area": "RajGardh", "votes": 25, "commision": 120, "commision_percentage": 30, "created_at": "May 8th 10:23", "payment_at": "May 8th 11:40"},
    {"enroller": "Shubham S", "assembly":"139-ABHANPUR","area": "200-RAIPUR RURAL", "votes": 25, "commision": 120, "commision_percentage": 30, "created_at": "May 8th 10:23", "payment_at": "May 8th 11:40"},
    {"enroller": "Sufiyan S", "assembly":"141-DHARSIWA","area": "RajGardh", "votes": 25, "commision": 120, "commision_percentage": 30, "created_at": "May 8th 10:23", "payment_at": "May 8th 11:40"},
    {"enroller": "Ajmal M", "assembly":"80-SANJARI BALOD","area": "RajGardh", "votes": 25, "commision": 120, "commision_percentage": 30, "created_at": "May 8th 10:23", "payment_at": "May 8th 11:40"},
  ];
  page = 1;
  globalPageSize = 30;
  total_count: any;
  activeData: any;
  api_calling_loader: any = {
    button: false,
    listLoader: false,
  };
  constructor(private http: HttpService, private message: NzMessageService) {}

  ngOnInit(): void {}

  getEnrollersVotersList(tableFilter?) {
    // this.api_calling_loader["listLoader"] = true;
    let data = {};
    if(this.searchValue){
      data['search'] = this.searchValue
    }
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data["page"] = tableFilter?.pageIndex;
      data["limit"] = tableFilter?.pageSize;
    } else {
      data["page"] = this.page;
      data["limit"] = this.globalPageSize;
    }
    // this.http.getEnrollersVotersList(data).subscribe((res: any) => {
    //   if (res?.success) {
    //   } else {
    //     this.message.error(res?.message);
    //   }
    // });
  }

  resetFilter() {
    this.searchValue = null;
    this.getEnrollersVotersList();
  }
  export(){
    
  }
}
