import { Component, OnInit } from "@angular/core";
import { NzMessageService } from "ng-zorro-antd/message";
import { GlobalService } from "src/app/service/global.service";
import { HttpService } from "src/app/service/http.service";

@Component({
  selector: "app-vouchers",
  templateUrl: "./vouchers.component.html",
  styleUrls: ["./vouchers.component.css"],
})
export class VouchersComponent implements OnInit {
  searchValue: any;
  vouchersDataList: any = [
    {
      id: "1",
      voucher_type: "Assembly",
      assembly: "138-RAIPUR CITY WEST",
      ledgerType: "Hotel Expense",
      groupType: "Cash",
      amount: "4250",
      date: new Date(),
      remarks: "Remarks",
    },
    {
      id: "2",
      voucher_type: "District",
      district: "199-RAIPUR CITY",
      ledgerType: "Travel",
      groupType: "Card",
      amount: "12100",
      date: new Date(),
      remarks: "Remarks",
    },
    {
      id: "3",
      voucher_type: "Enroller",
      assembly: "129-KHUJJI",
      ledgerType: "Food",
      groupType: "Card",
      amount: "950",
      date: new Date(),
      remarks: "Remarks",
    },
    {
      id: "4",
      voucher_type: "Assembly",
      assembly: "194-MOHLA-MANPUR-CHOWKI",
      ledgerType: "Travel",
      groupType: "Cheque",
      amount: "9050",
      date: new Date(),
      remarks: "Remarks",
    },
    {
      id: "5",
      voucher_type: "District",
      district: "199-RAIPUR CITY",
      ledgerType: "Travel",
      groupType: "Card",
      amount: "12100",
      date: new Date(),
      remarks: "Remarks",
    },
  ];
  currentVoucherType: any;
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
  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalService) {}

  ngOnInit(): void {
    this.currentVoucherType = this.vouchers[0];
  }

  getVouchersList(tableFilter?) {
    this.api_calling_loader["listLoader"] = true;
    let data = {};
   
    data["voucher_type"] = this.currentVoucherType?.name;
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data["page"] = tableFilter?.pageIndex;
      data["limit"] = tableFilter?.pageSize;
    } else {
      data["page"] = this.page;
      data["limit"] = this.globalPageSize;
    }
    if (this.searchValue) {
      data['page'] = 1
      data["search"] = this.searchValue;
    }
    this.http.vouchersList(data).subscribe((res: any) => {
      if (res?.success) {
        this.vouchersDataList = res?.data;
        this.total_count = res?.total_count
        this.api_calling_loader["listLoader"] = false;
      } else {
        this.message.error(res?.message);
        this.api_calling_loader["listLoader"] = false;
      }
    });
  }

  resetFilter() {
    this.searchValue = null;
    this.page = 1
    this.getVouchersList();
  }

  getVoucherType() {
    return this.vouchersDataList?.filter(
      (res) => res.voucher_type == this.currentVoucherType?.name
    );
  }
}
