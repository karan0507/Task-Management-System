import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { NzMessageService } from "ng-zorro-antd/message";
import { GlobalService } from "src/app/service/global.service";
import { HttpService } from "src/app/service/http.service";
import * as moment from "moment";
@Component({
  selector: "app-add-edit-vouchers",
  templateUrl: "./add-edit-vouchers.component.html",
  styleUrls: ["./add-edit-vouchers.component.css"],
})
export class AddEditVouchersComponent implements OnInit {
  voucherForm: FormGroup;
  enrollerslist: any = [];
  ledgerTypeList: any = [];
  groupList: any = [];
  isEdit: boolean;
  voucher_id: any;
  currentEnrollerData: any;
  api_calling_loader = {
    button1: false,
    button2: false,
    button4: false,
    button3: false,
    button5:false,
    cardLoader: false
  };
  isLedgerType: boolean = false
  isModalOpen: boolean = false;
  modalInputData: any;
  constructor(
    private fb: FormBuilder,
    private http: HttpService,
    private message: NzMessageService,
    public globalService: GlobalService,
    private router: Router,
    private ac_route: ActivatedRoute
  ) {
    this.ac_route.queryParams.subscribe((params) => {
      if (params.id) {
        console.log(params);
        this.voucher_id = params.id;
        this.isEdit = true;
        this.getEnrollerData();
      } else {
        this.isEdit = false;
      }
    });
  }

  ngOnInit(): void {
    this.voucherForm = this.fb.group({
      voucherType: [null, [Validators.required]],
      currentEnrollers: [null, [Validators.required]],
      ledgerType: [null, [Validators.required]],
      groupType: [null, [Validators.required]],
      amount: [null, [Validators.required, Validators.min(1)]],
      date: [null, [Validators.required]],
      remarks: [null],
    });
  }

  getEnrollerData() {
    this.api_calling_loader['cardLoader'] = true
    let data = [];
    data["id"] = this.voucher_id;
    this.http.vouchersList(data).subscribe((res: any) => {
      if (res?.success) {
        this.currentEnrollerData = res?.data[0];
        const key_set = ["Assembly", "Enroller", "District", "Candidate", "HO"]

        for (var i in key_set) {

          console.log(this.currentEnrollerData[key_set[i].toLowerCase()]?.id)
          if (i == "HO") {
            this.voucherForm.get("voucherType").patchValue(i);
            return
          }
          if (this.currentEnrollerData[key_set[i].toLowerCase()]) {
            this.voucherForm.get("voucherType").patchValue("Assembly");
            this.enrollerslist.push({
              id: this.currentEnrollerData[key_set[i].toLowerCase()]?.id,
              name: this.currentEnrollerData[key_set[i].toLowerCase()]?.name,
            });
            this.voucherForm.get("currentEnrollers").patchValue(this.enrollerslist[0]);
          }
        }



        // if (this.voucherForm.get("voucherType").value == "Assembly"){
        //   this.enrollerslist.push({
        //     id: this.currentEnrollerData?.assembly?.id,
        //     name: this.currentEnrollerData?.assembly?.name,
        //   });
        //   this.voucherForm.get("currentEnrollers").patchValue(this.enrollerslist[0]);
        // }

        // if (this.currentEnrollerData?.assembly !== null) {
        //   this.voucherForm.get("voucherType").patchValue("Assembly");

        //   this.enrollerslist.push({
        //     id: this.currentEnrollerData?.assembly?.id,
        //     name: this.currentEnrollerData?.assembly?.name,
        //   });
        //   this.voucherForm.get("currentEnrollers").patchValue(this.enrollerslist[0]);
        // } else if (this.currentEnrollerData?.enroller !== null) {
        //   this.voucherForm.get("voucherType").patchValue("Enroller");
        //   this.enrollerslist.push({
        //     id: this.currentEnrollerData?.enroller?.id,
        //     name: this.currentEnrollerData?.enroller?.name,
        //   });
        //   this.voucherForm.get("currentEnrollers").patchValue(this.enrollerslist[0]);

        // } else if (this.currentEnrollerData?.district !== null) {
        //   this.voucherForm.get("voucherType").patchValue("District");
        //   this.enrollerslist.push({
        //     id: this.currentEnrollerData?.district?.id,
        //     name: this.currentEnrollerData?.district?.name,
        //   });
        //   this.voucherForm.get("currentEnrollers").patchValue(this.enrollerslist[0]);
        // } else if (this.currentEnrollerData?.candidate !== null) {
        //   this.voucherForm.get("voucherType").patchValue("Candidate");
        //   this.enrollerslist.push({
        //     id: this.currentEnrollerData?.candidate?.id,
        //     name:  this.currentEnrollerData?.candidate?.first_name +
        //     this.currentEnrollerData?.candidate?.last_name,
        //   });
        //   this.voucherForm.get("currentEnrollers").patchValue(this.enrollerslist[0]);
        // } else {
        //   this.voucherForm.get("voucherType").patchValue("HO");
        // }
        this.ledgerTypeList.push({ id: this.currentEnrollerData?.ledger_type?.id, name: this.currentEnrollerData?.ledger_type?.name })
        this.voucherForm.get('ledgerType').patchValue(this.ledgerTypeList[0])
        // this.voucherForm.get("ledgerType").patchValue(this.currentEnrollerData?.ledger_type);
        this.voucherForm.get("groupType").patchValue(this.currentEnrollerData?.expense_type);
        this.groupList.push({ id: this.currentEnrollerData?.expense_type?.id, name: this.currentEnrollerData?.expense_type?.name })
        this.voucherForm.get('groupType').patchValue(this.groupList[0])
        this.voucherForm.get("amount").patchValue(this.currentEnrollerData?.amount);
        this.voucherForm.get("date").patchValue(this.currentEnrollerData?.expense_date);
        this.voucherForm.get("remarks").patchValue(this.currentEnrollerData?.remarks);
        this.api_calling_loader['cardLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_calling_loader['cardLoader'] = false

      }
    });

  }

  updateValidators(type) {
    if (type == "clear") {
      this.voucherForm.get("currentEnrollers").clearValidators();
      return false;
    } else {
      this.voucherForm
        .get("currentEnrollers")
        .setValidators(Validators.required);
      return true;
    }
  }

  getEnrollerList(type) {
    if (type == "User") {
      this.http
        .getGlobalUser(this.voucherForm.get("voucherType").value)
        .subscribe((res: any) => {
          if (res?.success) {
            this.enrollerslist = res?.data;
          } else {
            this.message.error(res?.message);
          }
        });
    } else if (type == "master") {
      this.http
        .getGlobalMaster(this.voucherForm.get("voucherType").value)
        .subscribe((res: any) => {
          if (res?.success) {
            this.enrollerslist = res?.data;
          } else {
            this.message.error(res?.message);
          }
        });
    } else if (type == "Ledgermaster") {
      this.http.getGlobalMaster("LedgerType").subscribe((res: any) => {
        if (res?.success) {
          this.ledgerTypeList = res?.data;
        }
      });
    } else if (type == "group") {
      this.http.getGlobalMaster("ExpenseType").subscribe((res: any) => {
        if (res?.success) {
          this.groupList = res?.data;
        }
      });
    }
  }

  submitVoucher(type) {
    let data = {};
    if (this.isEdit) {
      data["id"] = this.voucher_id;
    }
    data["voucher_type"] = this.voucherForm.get("voucherType").value;
    if (data["voucher_type"] !== "HO") {
      data[data["voucher_type"].toLowerCase()] =
        this.voucherForm.get("currentEnrollers").value?.id;
    }
    // data[this.voucherForm.get("currentEnrollers").value?.name] = this.voucherForm.get("currentEnrollers").value
    data["ledger_type"] = this.voucherForm.get("ledgerType").value?.id;
    data["expense_type"] = this.voucherForm.get("groupType").value?.id;
    data["amount"] = this.voucherForm.get("amount").value;
    data["expense_date"] = moment(this.voucherForm.get("date").value).format(
      "YYYY-MM-DD"
    );
    data["remarks"] = this.voucherForm.get("remarks").value;
    let temp = this.globalService.globalEncryptionFunction(data)
    if (type == "save") {
      this.api_calling_loader["button2"] = true;
      this.http.addEditVoucher(temp).subscribe((res: any) => {
        if (res?.success) {
          this.api_calling_loader["button2"] = false;
          this.message.success(res?.message);
          this.router.navigateByUrl("/accounts/vouchers");
        } else {
          this.message.error(res?.message);
          this.api_calling_loader["button2"] = false;
        }
      });
    } else {
      this.api_calling_loader["button1"] = true;
      this.http.addEditVoucher(temp).subscribe((res: any) => {
        if (res?.success) {
          this.api_calling_loader["button1"] = false;
          this.message.success(res?.message);
          this.voucherForm.reset();
        } else {
          this.message.error(res?.message);
          this.api_calling_loader["button1"] = false;
        }
      });
    }
  }

  handleCancel() {
    // this.modalInputData = null
    // this.isLedgerType = false;
    this.isModalOpen = false

  }


  handleOk() {
    this.api_calling_loader['button5'] = true
    let data = {}
    data['name'] = this.modalInputData
    let temp = this.globalService.globalEncryptionFunction(data)
    if (this.isLedgerType) {
      this.http.addExpenseLedger('ledger',temp).subscribe((res:any)=>{
        if(res?.success){
          this.message.success(res?.message)
          this.modalInputData = null
          this.api_calling_loader['button5'] = false
          this.isModalOpen = false
        }else{
          this.message.error(res?.message)
          this.api_calling_loader['button5'] = false
        }
      })   
    } else {
      this.http.addExpenseLedger('expense',temp).subscribe((res:any)=>{
        if(res?.success){
          this.message.success(res?.message)
          this.modalInputData = null
          this.api_calling_loader['button5'] = false
          this.isModalOpen = false
        }else{
          this.message.error(res?.message)
          this.api_calling_loader['button5'] = false
        }
      })   
    }
  }
}
