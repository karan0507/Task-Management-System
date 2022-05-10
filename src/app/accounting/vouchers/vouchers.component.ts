import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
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

  _currEnroller: any
  _currDistrict: any
  _currAssembly: any
  _currCandidate: any
  _currLedgerType: any
  _currExpenseType: any
  ledgerTypeList: any = []
  groupList: any = []
  constructor(private http: HttpService, private router: Router, private message: NzMessageService, public global: GlobalService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    // this.currentVoucherType = this.vouchers[0]?.id;

    this.route.queryParams.subscribe(params => {
      if (params['voucherTab']) {
        this.currentVoucherType = this.vouchers.find(res=>res.id == params['voucherTab'])
      } else {
        this.currentVoucherType = this.vouchers[0]
      }
    })
  }
  getFocusList(type) {
    if (type == 'ledger') {
      this.http.getGlobalMaster("LedgerType").subscribe((res: any) => {
        if (res?.success) {
          this.ledgerTypeList = res?.data;
        }
      });
    } else {
      this.http.getGlobalMaster("ExpenseType").subscribe((res: any) => {
        if (res?.success) {
          this.groupList = res?.data;
        }
      });
    }
  }

  getVouchersList(tableFilter?) {
    this.api_calling_loader["listLoader"] = true;
    let data = {};

    data["voucher_type"] = this.currentVoucherType?.name;
    if (tableFilter) {
      this.page = tableFilter.pageIndex;
      this.globalPageSize = tableFilter.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    } else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if (this.searchValue) {
      data['search'] = this.searchValue
    }
    if (this._currDistrict) {
      data['district'] = this._currDistrict
    }
    if (this._currAssembly) {
      data['assembly'] = this._currAssembly
    }
    if (this._currCandidate) {
      data['candidate'] = this._currCandidate
    }
    if (this._currEnroller) {
      data['enroller'] = this._currEnroller
    }
    if (this._currExpenseType) {
      data['ledger_type'] = this._currExpenseType
    }
    if (this._currLedgerType) {
      data['expense_type'] = this._currLedgerType
    }
    // let temp = this.global.globalEncryptionFunction(data)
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
    this._currEnroller = null
    this._currDistrict = null
    this._currAssembly = null
    this._currCandidate = null
    this.searchValue = null
    this.page = 1
    this.getVouchersList();
  }

  getVoucherType() {
    return this.vouchersDataList?.filter(
      (res) => res.voucher_type == this.currentVoucherType?.name
    );
  }

  voucherTabChange() {
    this.router.navigate([this.router.url.split('?')[0]], { queryParams: { voucherTab: this.currentVoucherType?.id } });
    this.getVouchersList()
  }

  deleteAccout(id){
    this.http.deleteAccount(id).subscribe((res : any )=>{
      if(res?.success){
        this.message.success(res?.message)
        this.getVouchersList()
      }else{
        this.message.error(res?.message)
      }
    })
  }
}
