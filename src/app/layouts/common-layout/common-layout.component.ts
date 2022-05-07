import { Component } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from "@angular/router";
import { NzMessageService } from 'ng-zorro-antd/message';
import { Observable } from "rxjs";
import { distinctUntilChanged, filter, map, startWith } from "rxjs/operators";
import { GlobalService } from 'src/app/service/global.service';
import { HttpService } from 'src/app/service/http.service';
import { IBreadcrumb } from "../../shared/interfaces/breadcrumb.type";
import { ThemeConstantService } from '../../shared/services/theme-constant.service';

@Component({
    selector: 'app-common-layout',
    templateUrl: './common-layout.component.html',
})

export class CommonLayoutComponent  {

    breadcrumbs$: Observable<IBreadcrumb[]>;
    contentHeaderDisplay: string;
    isFolded : boolean ;
    isSideNavDark : boolean;
    isExpand: boolean;
    selectedHeaderColor: string;
    showBreadCrumb: any;
    isSlash : boolean = false;
    constructor(private router: Router,  private activatedRoute: ActivatedRoute, private themeService: ThemeConstantService, private globaldata: GlobalService, private message:NzMessageService, private HttpService: HttpService) {
        this.router.events.pipe(
            filter(event => event instanceof NavigationEnd),
            map(() => {
                let child = this.activatedRoute.firstChild;
                while (child) {
                    if (child.firstChild) {
                        child = child.firstChild;
                    } else if (child.snapshot.data && child.snapshot.data['headerDisplay']) {
                        return child.snapshot.data['headerDisplay'];
                    } else {
                        return null;
                    }
                }
                return null;
            })
        ).subscribe( (data: any) => {
            this.contentHeaderDisplay = data;
        });
    }

    ngOnInit() {
        if (localStorage.getItem('iyc_user_token')) {
            this.VerifyUserFunction()
        } else {
            this.message.error('Authentication Data not Found, kindly login again')
            this.router.navigate(['/authentication/login']);
        }
        // alert('Common Layout working');
        this.breadcrumbs$ = this.router.events.pipe(
            startWith(new NavigationEnd(0, '/', '/')),
            filter(event => event instanceof NavigationEnd),distinctUntilChanged(),
            map(data => this.buildBreadCrumb(this.activatedRoute.root))
        );
        this.themeService.isMenuFoldedChanges.subscribe(isFolded => this.isFolded = isFolded);
        this.themeService.isSideNavDarkChanges.subscribe(isDark => this.isSideNavDark = isDark);
        this.themeService.selectedHeaderColor.subscribe(color => this.selectedHeaderColor = color);   
        this.themeService.isExpandChanges.subscribe(isExpand => this.isExpand = isExpand);     
    }

    private buildBreadCrumb(route: ActivatedRoute, url: string = '', breadcrumbs: IBreadcrumb[] = []): IBreadcrumb[] {
        let label = '', path = '/', display = null, title, params = '';

        if (route.routeConfig) {
            if (route.routeConfig.data) {
                // console.log(route.routeConfig.path)
                label = route.routeConfig.data['title'];
                if (route.routeConfig.data['custom_url']) {
                    path += route.routeConfig.data['custom_url'];
                } else {
                    path += route.routeConfig.path;
                }
                if (route.routeConfig.data['params']) {
                    params = route.routeConfig.data['params']
                }
                if (route.routeConfig.data['parent'] && route.routeConfig.data['title']) {
                    this.isSlash = true
                }else if(route.routeConfig.data['parent'] && !route.routeConfig.data['title']){
                    this.isSlash = false
                }
                this.showBreadCrumb = route.routeConfig.data['parent'];
            }
        }
        // else {
        //     label = 'Dashboard';
        //     path += 'dashboard';
        // }

        const nextUrl = path && path !== '/dashboard' ? `${url}${path}` : url;
        const breadcrumb = <IBreadcrumb>{
            label: label, url: nextUrl, title: title
        };

        const newBreadcrumbs = label ? [...breadcrumbs, breadcrumb] : [...breadcrumbs];
        if (route.firstChild) {
            return this.buildBreadCrumb(route.firstChild, nextUrl, newBreadcrumbs);
        }
        return newBreadcrumbs;
    }

    VerifyUserFunction() {
        // var end_point = JSON.parse(localStorage.getItem('biomech_user_data')).user_type.name == 'Stockists' ? 'stockist/client-auth/verify-user' : 'employee/employee-auth/verify-user'
        var end_point = 'users/auth/verify-user';
        var device_type = this.globaldata.checkBrowserType()
        let data = new FormData()
        // data.append('fcm_id', this.firebaseFCMTokenValue)
        // data.append('device_type', device_type)
        // if(JSON.parse(localStorage.getItem('iyc_user_data')).user_type.name == 'Stockists'){
        //     data.append('stockist_code', JSON.parse(localStorage.getItem('biomech_user_data'))?.client_company?.unique_code)
        //   }
        this.HttpService.verifyUserAPI(data, end_point).subscribe((res) => {
            if (res.success) {
                this.globaldata.sendUserData(res);
                // if (JSON.parse(localStorage.getItem('biomech_user_data')).user_type.name == 'Stockists') {
                //     this.generateDepotData(res.data.client_company.depot_mapping, false)
                // } else if (JSON.parse(localStorage.getItem('biomech_user_data')).user_type.name == 'Business Manager') {
                //     this.generateDepotData(res.data.all_depots_mapped_data, false)
                // } else if (JSON.parse(localStorage.getItem('biomech_user_data')).user_type.name == 'Head Office') {
                //     this.getDepotListForHOFunction(res.data)
                // } else if (JSON.parse(localStorage.getItem('biomech_user_data')).user_type.name == 'Regional Business Manager') {
                //     this.generateDepotData(res.data.all_depots_mapped_data, false)
                // }
                localStorage.setItem('iyc_user_data', JSON.stringify(res.data))
            }
            else {
                // if (JSON.parse(localStorage.getItem('biomech_user_data')).user_type.name == 'Stockists') {
                //     this.router.navigate(['/authentication/login']);
                // } else {
                    this.router.navigate(['/authentication/employee-login']);
                // }
                localStorage.removeItem('iyc_user_token')
                localStorage.removeItem('iyc_user_data')
            }
        }, (err) => {
            // if (JSON.parse(localStorage.getItem('biomech_user_data')).user_type.name == 'Stockists') {
                this.router.navigate(['/authentication/login']);
            // } else {
            //     this.router.navigate(['/authentication/employee-login']);
            // }
            localStorage.removeItem('iyc_user_token')
            localStorage.removeItem('iyc_user_data')
        })
    }


}