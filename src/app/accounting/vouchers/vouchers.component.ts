import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-vouchers",
  templateUrl: "./vouchers.component.html",
  styleUrls: ["./vouchers.component.css"],
})
export class VouchersComponent implements OnInit {
  searchValue: any;
  vouchersDataList: any = [];
  currentVoucherType = 1;
  vouchers = [
    { id: 1, name: "Assembly" },
    { id: 2, name: "District" },
    { id: 3, name: "Enroller" },
    { id: 4, name: "HO" },
    { id: 5, name: "Candidate" },
  ];
  page = 1;
  globalPageSize = 30;
  total_count: any;
  activeData: any;
  api_calling_loader: any = {
    button: false,
    listLoader: false,
  };
  constructor() {}

  ngOnInit(): void {}

  getVouchersList(tableFilter?) {
    // this.api_calling_loader["listLoader"] = true;
    let data = {};
    if (this.searchValue) {
      data["search"] = this.searchValue;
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
    this.getVouchersList();
  }
  export() {}
}
