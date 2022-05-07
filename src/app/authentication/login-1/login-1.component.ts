import { Component } from '@angular/core'
import { FormBuilder, FormGroup,  Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/service/http.service';


@Component({
    templateUrl: './login-1.component.html'
})

export class Login1Component {
    loginForm: FormGroup;

    constructor(private fb: FormBuilder, private http : HttpService, private message : NzMessageService, private route : Router, private active_route: ActivatedRoute) {
    }

    ngOnInit(): void {
        this.loginForm = this.fb.group({
            userName: [ null, [ Validators.required ] ],
            password: [ null, [ Validators.required ] ]
        });
    }

    submitForm(): void {
      for (const i in this.loginForm.controls) {
          this.loginForm.controls[ i ].markAsDirty();
          this.loginForm.controls[ i ].updateValueAndValidity();
      }
      this.route.navigateByUrl('/dashboard')
  }

}    