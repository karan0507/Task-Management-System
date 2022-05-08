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
  addEnroller: FormGroup;
  enrollerslist: any = [
    { id: 1, name: "Sufiyan", voucher_type: "Assembly" },
    { id: 2, name: "Shubham", voucher_type: "Lok Sabha" },
    { id: 3, name: "Karan", voucher_type: "District" },
  ];
  enrollerTableList: any = [
    { id: 1, name: "Shubham","assembly":"80-SANJARI BALOD", vote: "3", area:"673-TAKESHWAR-MANDAVI-BALOD-SANJARI BALOD-M-T",time:new Date,createdAt:new Date },
    { id: 1, name: "Karan","assembly":"136-RAIPUR CITY NORTH", vote: "39", area:"1339-PALASH-MALHOTRA-RAIPUR CITY-RAIPUR CITY NORTH-M-G",time:new Date,createdAt:new Date },
    { id: 1, name: "Shubham","assembly":"139-ABHANPUR", vote: "87", area:"1379-JAYAVARDHAN-BAGHEL-RAIPUR RURAL-ABHANPUR-M-S",time:new Date,createdAt:new Date },
    { id: 1, name: "Hastin","assembly":"141-DHARSIWA", vote: "54", area:"1339-PALASH-MALHOTRA-RAIPUR CITY-RAIPUR CITY NORTH-M-G",time:new Date,createdAt:new Date },
  ];

  aseemblyList:any = [{"id":"1",name:"136-RAIPUR CITY NORTH	"},
  {"id":"2",name:"141-DHARSIWA"},
  {"id":"3",name:"139-ABHANPUR"},
  {"id":"4",name:"129-KHUJJI"},
  {"id":"5",name:"80-SANJARI BALOD"}]
  total_count: any;
  globalPageSize: any;
  page = 1;
  checked: boolean = false;
  indeterminate: boolean = false;
  setOfCheckedId = new Set<number>();
  api_call_loader: any = {
    'button': false,
    'listLoader': false,
  };
  searchValue: any;

  constructor(
    private fb: FormBuilder,
    private message: NzMessageService,
    public globalfunction: GlobalService,
    private http: HttpService
  ) {}

  ngOnInit(): void {
    this.addEnroller = this.fb.group({
      currentEnrollers: [null, [Validators.required]],
      voucher_type: [null, [Validators.required]],
      no_of_votes: [null, [Validators.required, Validators.min(1)]],
      area: [null, [Validators.required]],
    });
  }

  saveEnrollerData() {
    this.api_call_loader['button'] = true
   setTimeout(() => {
    this.enrollerTableList.unshift({
      id: this.enrollerTableList?.length + 1,
      name: (this.addEnroller.get("currentEnrollers").value)?.name,
      assembly:(this.addEnroller.get("voucher_type").value)?.name,
      vote: this.addEnroller.get("no_of_votes").value,
      area: this.addEnroller.get("area").value,
      time: new Date(),
      createdAt: new Date(),
    });
    this.addEnroller.reset();
   }, 800);
   this.api_call_loader['button'] = false
    // this.http.addEnrollerData().subscribe((res : any)=>{
    //   if(res?.success){
    //     this.addEnroller.reset()
    //   }
    // })
  }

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
