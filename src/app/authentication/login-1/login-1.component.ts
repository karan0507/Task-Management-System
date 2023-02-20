import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { NzMessageService } from "ng-zorro-antd/message";
import { timer } from "rxjs";
import { take, map } from "rxjs/operators";
import { GlobalService } from "src/app/service/global.service";
import { HttpService } from "src/app/service/http.service";
import { NgxPermissionsService } from 'ngx-permissions';
// import * as timer from 'rxjs';

@Component({
  templateUrl: "./login-1.component.html",
})
export class Login1Component {
  loginForm: FormGroup;
  modalHeadingTitle = "Terms of service";
  termConditionModal: boolean = false;
  _currentSection = "loginForm";
  isStockistCode: boolean = false;
  otpBoxValue = "";
  _apiCallLoader = {
    loginloader: false,
    verifyOTP: false,
  };

  count_value = 60;
  realCountertimer: any;
  firebaseFCMTokenValue = "";
  formatedMobileString: any;
  stockistCode: any;
  // globalFunction: any;
//   HttpService: any;

  constructor(
    private globalFunction: GlobalService,
    private fb: FormBuilder,
    private HttpService: HttpService,
    private message: NzMessageService,
    private router: Router,
    private active_route: ActivatedRoute,
    private permissionsService: NgxPermissionsService
  ) {}

  ngOnInit(): void {
    // this.loginForm = this.fb.group({
    //   userName: [null, [Validators.required]],
    //   password: [null, [Validators.required]],
    // });
    this.loginForm = this.fb.group({
        mobile: [null, [Validators.required, Validators.pattern('^[A-Z]{2}[0-9]{4}$')]],
    });

    this.loginForm.controls['mobile'].valueChanges.subscribe(value => {
        // console.log(value)
        let isnum = /^[A-Z]{2}/.test(value);
        if (isnum) {
            this.loginForm.get('mobile').setValidators([Validators.required, Validators.pattern('^[A-Z]{2}[0-9]{4}$')]);
            this.loginForm.get('mobile').updateValueAndValidity({ emitEvent: false });
            this.isStockistCode = true
        } else {
            this.loginForm.get('mobile').setValidators([Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]);
            this.loginForm.get('mobile').updateValueAndValidity({ emitEvent: false });
            this.isStockistCode = false
        }
    });
    // if(){
    //   this.checkUserLoggedInOrNot();
    // }
    if(localStorage.getItem('iyc_user_data')){
      this.VerifyUserFunction()
    }
  }

  //     submitForm(): void {
  //       for (const i in this.loginForm.controls) {
  //           this.loginForm.controls[ i ].markAsDirty();
  //           this.loginForm.controls[ i ].updateValueAndValidity();
  //       }
  //       this.route.navigateByUrl('/dashboard')
  //   }
  submitForm(form): void {
    for (const i in this.loginForm.controls) {
      this.loginForm.controls[i].markAsDirty();
      this.loginForm.controls[i].updateValueAndValidity();
    }
    if (this.loginForm.valid) {
      this.sendOTPAPIFunction(form);
    }
  }

  sendOTPAPIFunction(form) {
    let data = new FormData();
    this.formatedMobileString = this.loginForm.value.mobile.replace(
      /.(?=.{2})/g,
      "X"
    );
    // if (this.isStockistCode) {
    //   data.append("stockist_code", form.value.mobile);
    // } else {
      data.append("mobile", form.value.mobile);
    // }
    this._apiCallLoader["loginloader"] = true;
    var end_point ="users/auth/send-otp";
    //   this.router.url == "/authentication/employee-login"
    //     ? "employee/employee-auth/send-otp"
    //     : "stockist/client-auth/send-otp";
    this.HttpService.UserLoginSendOTP(data, end_point).subscribe((res) => {
          this.setTimerFromStart();
          this._apiCallLoader['loginloader'] = false
          if (res.success) {
                this.message.success(res.message)
                this._currentSection = 'OTPVerification'
          }
    }, (err) => {
          this._apiCallLoader['loginloader'] = false
    })
  }

  VerifyUserFunction() {
    var end_point = 'users/auth/verify-user';
      // JSON.parse(localStorage.getItem("iyc_user_data")).user_type.name ==
      // "Stockists"
      //   ? "stockist/client-auth/verify-user"
      //   : "employee/employee-auth/verify-user";
    var device_type = this.globalFunction.checkBrowserType();
    let data = new FormData();
    // data.append("fcm_id", this.firebaseFCMTokenValue);
    // data.append("device_type", device_type);
    // if (this.isStockistCode) {
    //   data.append(
    //     "stockist_code",
    //     JSON.parse(localStorage.getItem("biomech_user_data"))?.client_company
    //       ?.unique_code
    //   );
    // }
    this.HttpService.verifyUserAPI(end_point).subscribe(
      (res) => {
        if (res.result) {
          this.globalFunction.sendUserData(res);
          localStorage.setItem("iyc_user_data", JSON.stringify(res.data));
          this.checkUserLoggedInOrNot(res);
        }
      },
      (err) => {
        // if (
        //   JSON.parse(localStorage.getItem("biomech_user_data")).user_type
        //     .name == "Stockists"
        // ) {
        //   this.router.navigate(["/authentication/login"]);
        // } else {
        //   this.router.navigate(["/authentication/employee-login"]);
        // }
        this.router.navigate(["/authentication/login"]);
        localStorage.removeItem("biomech_user_token");
        localStorage.removeItem("biomech_user_data");
      }
    );
  }

  checkUserLoggedInOrNot(res?) {
    if (localStorage.getItem('iyc_user_token')) {
          if (localStorage.getItem('iyc_user_data')) {
                // if (JSON.parse(localStorage.getItem('biomech_user_data')).user_type.name === 'Head Office') {
                //       this.globalFunction.setGlobalPermissionData('ho_user');
                //       this.router.navigate(['/ho-dashboard/home']);
                // } else if (JSON.parse(localStorage.getItem('biomech_user_data')).user_type.name === 'Business Manager') {
                //       this.globalFunction.setGlobalPermissionData('bm_user');
                //       this.router.navigate(['/dashboard/bm-dashboard']);
                // } else if (JSON.parse(localStorage.getItem('biomech_user_data')).user_type.name === 'Regional Business Manager') {
                //       this.globalFunction.setGlobalPermissionData('rbm_user');
                //       this.router.navigate(['/rbm-dashboard/home']);
                // } else {
                      // this.globalFunction.setGlobalPermissionData('stockist_user');
                      
                      if(res.data?.user_type?.name == 'Superuser'){
                        console.log('In Superuser');
                        
                        this.router.navigate(["/dashboard/home"]);
                      } else if(res.data?.user_type?.name == 'Data Operator' || res.data?.user_type?.name == 'Supervisor'){
                        this.router.navigate(["/data-operator/home"]);
                      }  else if(res.data?.user_type?.name == 'Account Manager'){
                        this.router.navigate(["/accounts/vouchers"]);
                      }
                // }
          }
    }
}

  verifyOTPFunction(form) {
    if (this.otpBoxValue.length < 6) {
      this.message.error("Please enter 6 digit OTP");
      return;
    }
    let data = new FormData();
    // if (this.isStockistCode) {
    //   data.append("stockist_code", form.value.mobile);
    // } else {
      data.append("mobile", form.value.mobile);
    // }
    var device_type = this.globalFunction.checkBrowserType();
    data.append("otp", this.otpBoxValue);
    // data.append("fcm_id", this.firebaseFCMTokenValue);
    // data.append("device_type", device_type);
    this._apiCallLoader["verifyOTP"] = true;
    var end_point = "users/auth/verify-otp";
      // this.router.url == "/authentication/employee-login"
      //   ? "employee/employee-auth/verify-otp"
      //   : "stockist/client-auth/verify-otp";
    this.HttpService.verifyOTPAPI(data, end_point).subscribe(
      (res) => {
        this._apiCallLoader["verifyOTP"] = false;
        if (res.success) {
          this.message.success(res.message);
          localStorage.setItem("iyc_user_token", res.token);
          localStorage.setItem("iyc_user_data", JSON.stringify(res));
          setTimeout(() => {
            // if (
            //   this.router.url == "/authentication/employee-login" &&
            //   res.data.user_type.name === "Head Office"
            // ) {
            //   this.globalFunction.setGlobalPermissionData("ho_user");
            //   this.router.navigate(["/ho-dashboard/home"]);
            // } else if (
            //   this.router.url == "/authentication/employee-login" &&
            //   res.data.user_type.name === "Business Manager"
            // ) {
            //   this.globalFunction.setGlobalPermissionData("bm_user");
            //   this.router.navigate(["/dashboard/bm-dashboard"]);
            // } else if (
            //   this.router.url == "/authentication/employee-login" &&
            //   res.data.user_type.name === "Regional Business Manager"
            // ) {
            //   this.globalFunction.setGlobalPermissionData("rbm_user");
            //   this.router.navigate(["/rbm-dashboard/home"]);
            // } else {
            //   this.globalFunction.setGlobalPermissionData("stockist_user");
            //   this.router.navigate(["/dashboard/home"]);
            // }
            // if(res.data?.user_type?.name == 'Superuser'){

            var permissions = res.permissions
            permissions.push('');
            this.permissionsService.loadPermissions(permissions);
            
            if(res.data?.user_type?.name == 'Superuser'){
              console.log('In Verify OTP Success');
              
              this.router.navigate(["/dashboard/home"]);
            } else if(res.data?.user_type?.name == 'Data Operator'){
              this.router.navigate(["/data-operator/home"]);
            }else if(res.data?.user_type?.name == 'Supervisor'){
              this.router.navigate(["/data-operator/supervisor"]);
            }  else if(res.data?.user_type?.name == 'Account Manager'){
              this.router.navigate(["/accounts/vouchers"]);
            }
          }, 0);
        }
      },
      (err) => {
        this._apiCallLoader["verifyOTP"] = false;
      }
    );
  }

  // on OTP input
  onInputChange(event) {
    this.otpBoxValue = event;
  }

  handleCancel() {
    this.termConditionModal = false;
  }

  // setTimer
  setTimerFromStart() {
    this.count_value = 60;
    timer(0, 1000)
      .pipe(
        take(this.count_value),
        map(() => --this.count_value)
      )
      .subscribe((value) => {
        this.realCountertimer = value;
      });
  }
}
