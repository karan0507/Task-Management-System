import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { NzMessageService } from "ng-zorro-antd/message";
import { GlobalService } from "src/app/service/global.service";
import { HttpService } from "src/app/service/http.service";

@Component({
  selector: "app-add-edit-vouchers",
  templateUrl: "./add-edit-vouchers.component.html",
  styleUrls: ["./add-edit-vouchers.component.css"],
})
export class AddEditVouchersComponent implements OnInit {
  voucherForm: FormGroup;
  enrollerslist: any = [
    { id: 1, name: "Sufiyan" },
    { id: 2, name: "Shubham" },
    { id: 3, name: "Karan" },
  ];
  ledgerTypeList: any = [];
  groupList: any = [];
  isEdit : boolean;
  voucher_id : any
  api_calling_loader = {
    'button':false,
  }
  constructor(
    private fb: FormBuilder,
    private http: HttpService,
    private message: NzMessageService,
    public globalService: GlobalService,
    private router: Router, private ac_route: ActivatedRoute 
  ) {

    this.ac_route.queryParams.subscribe((params) => {
      console.log(params)
      if (params.id) {
        console.log(params)
            this.voucher_id = params.id;
            this.isEdit = true;
      }else{
        this.isEdit = false
      }
      console.log(this.isEdit);
      
    });
  }

  ngOnInit(): void {
    this.voucherForm = this.fb.group({
      voucherType: [null, [Validators.required]],
      currentEnrollers: [null, [Validators.required]],
      ledgerType: [null, []],
      groupType: [null, []],
      amount: [null, [Validators.required, Validators.min(1)]],
      date: [null, [Validators.required]],
      remarks:[null]
    });

  }
}
