import { Component } from '@angular/core'
import { Router } from '@angular/router';

@Component({
    templateUrl: './error-1.component.html'
})

export class Error1Component {
    constructor(private router: Router){}
    onClickRedirectToAssignedRouter(){
        const res = JSON.parse(localStorage.getItem('iyc_user_data'))
        console.log(res);
        if(res.data?.user_type?.name == 'Superuser'){
          this.router.navigate(["/data-operator/home"]);
          } else if(res.data?.user_type?.name == 'Data Operator'){
            this.router.navigate(["/data-operator/home"]);
          }  else if(res.data?.user_type?.name == 'Account Manager'){
            this.router.navigate(["/accounts/vouchers"]);
          }
    }
}    