import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from '../service/global.service';
import { HttpService } from '../service/http.service';
import { ThemeConstantService } from '../shared/services/theme-constant.service';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
})

export class DashboardComponent implements OnInit {
    themeColors = this.colorConfig.get().colors;
    defaultTable = ['something']
    globalStaticDataset = {
        "Enroller": [],
        "Candidate": [],
        "Zone": [],
        "Loksabha": [],
        "District": [],
        "Assembly": [],
    }
    // Line Chart
    // lineChart
    lineChartData: Array<any> = [
        { data: [65, 59, 80, 81, 56, 55, 40], label: 'Votes' },
        { data: [28, 48, 40, 19, 86, 27, 90], label: 'Time' }
    ];
    currentLineChartLabelsIdx = 1;
    lineChartLabels: Array<any> = ["16th", "17th", "18th", "19th", "20th", "21th", "22th"];
    lineChartOptions: any = {
        responsive: true,
        hover: {
            mode: 'nearest',
            intersect: true
        },
        tooltips: {
            mode: 'index'
        },
        scales: {
            xAxes: [{
                gridLines: [{
                    display: false,
                }],
                ticks: {
                    display: true,
                    fontColor: this.themeColors.grayLight,
                    fontSize: 13,
                    padding: 10
                }
            }],
            yAxes: [{
                gridLines: {
                    drawBorder: false,
                    drawTicks: false,
                    borderDash: [3, 4],
                    zeroLineWidth: 1,
                    zeroLineBorderDash: [3, 4]
                },
                ticks: {
                    display: true,
                    max: 100,
                    stepSize: 20,
                    fontColor: this.themeColors.grayLight,
                    fontSize: 13,
                    padding: 10
                }
            }],
        }
    };
    lineChartColors: Array<any> = [
        {
            backgroundColor: this.themeColors.transparent,
            borderColor: this.themeColors.blue,
            pointBackgroundColor: this.themeColors.blue,
            pointBorderColor: this.themeColors.white,
            pointHoverBackgroundColor: this.themeColors.blueLight,
            pointHoverBorderColor: this.themeColors.blueLight
        },
        {
            backgroundColor: this.themeColors.transparent,
            borderColor: this.themeColors.cyan,
            pointBackgroundColor: this.themeColors.cyan,
            pointBorderColor: this.themeColors.white,
            pointHoverBackgroundColor: this.themeColors.cyanLight,
            pointHoverBorderColor: this.themeColors.cyanLight
        }
    ];
    lineChartLegend = true;
    lineChartType = 'line';

    staticFiltersKeys = [{ 'model': "Enroller", 'type': 'user' },
    { 'model': 'Candidate', 'type': 'user' },
    { 'model': 'Zone', 'type': 'user' },
    { 'model': 'Assembly', 'type': 'master' },
    { 'model': 'Loksabha', 'type': 'master' },
    { 'model': 'District', 'type': 'master' }]

    leastAssemblyData = [
        { 'name': 'Sufiyan', 'votes': 999, 'percentage': 30 },
        { 'name': 'Sufiyan', 'votes': 999, 'percentage': 30 },
        { 'name': 'Sufiyan', 'votes': 999, 'percentage': 30 },
        { 'name': 'Sufiyan', 'votes': 999, 'percentage': 30 },
    ]

    bestAssemblydata = [
        { 'name': 'Karan', 'votes': 834, 'percentage': 20 },
        { 'name': 'Karan', 'votes': 834, 'percentage': 20 },
        { 'name': 'Karan', 'votes': 834, 'percentage': 20 },
        { 'name': 'Karan', 'votes': 834, 'percentage': 20 },
    ]


    analyticCardDataset = [
        { "heading": "Least Performing Assembly", "table_data": this.leastAssemblyData, 'icon': 'fall' },
        { "heading": "Best Performing Assembly", "table_data": this.bestAssemblydata, 'icon': 'rise' },

        { "heading": "Least Performing District", "table_data": this.bestAssemblydata, 'icon': 'fall' },
        { "heading": "Best Performing District", "table_data": this.bestAssemblydata, 'icon': 'rise' },

        { "heading": "Least Performing Candidates", "table_data": this.bestAssemblydata, 'icon': 'fall' },
        { "heading": "Best Performing Candidates", "table_data": this.bestAssemblydata, 'icon': 'rise' },

        { "heading": "Least Performing Enrollers", "table_data": this.bestAssemblydata, 'icon': 'fall' },
        { "heading": "Best Performing Enrollers", "table_data": this.bestAssemblydata, 'icon': 'rise' },

    ]




    matricsData = [
        { header: "Total No. Of Votes", value: '23,129' },
        { header: "Votes / Time", value: '1702' },
        { header: "Total Payment", value: '₹ 23,129' },
        { header: "Time Band", value: '23,129' },
        { header: "Total Enrollers", value: '81702' },
        { header: "Total Enrollers On Platform", value: '3,129' }
    ]
    constructor(private http: HttpService,public message: NzMessageService, public global: GlobalService, private colorConfig: ThemeConstantService) { }

    ngOnInit(): void {
        this.getGraphData()
        this.getTotalCountVotes()
    }


    getGraphData() {
        this.http.getDashboardGraphCount().subscribe((res: any) => {
            if (res?.success) {
                this.lineChartData = res?.data
            }else{
                this.message.error(res?.message)
            }
        })
    }

    getTotalCountVotes() { 
        this.http.getDashboardApiCount().subscribe((res: any) => {
            if (res?.success) {
                this.matricsData = []
                this.matricsData = res?.data
            }else{
                this.message.error(res?.message)
            }
        })
    }



    enrollerslist: any = [{ id: 1, name: 'Sufiyan' }, { id: 2, name: 'Shubham' }, { id: 3, name: 'Karan' }];

    /// graph
    revenueChartFormat: string = 'revenueMonth';

    revenueChartData: Array<any> = [{
        data: [30, 60, 40, 50, 40, 55, 85, 65, 75, 50, 70],
        label: 'Series A'
    }];
    currentrevenueChartLabelsIdx = 1;
    revenueChartLabels: Array<any> = ["9Am", "10AM", "11AM", "12AM", "1PM", "2PM", "3PM", "4PM", "5PM", "6PM", "8PM"];
    revenueChartOptions: any = {
        maintainAspectRatio: false,
        responsive: true,
        hover: {
            mode: 'nearest',
            intersect: true
        },
        tooltips: {
            mode: 'index'
        },
        scales: {
            xAxes: [{
                gridLines: [{
                    display: false,
                }],
                ticks: {
                    display: true,
                    fontColor: "black",
                    fontSize: 13,


                    padding: 10
                }
            }],
            yAxes: [{
                gridLines: {
                    drawBorder: false,
                    drawTicks: false,
                    borderDash: [3, 4],
                    zeroLineWidth: 1,
                    zeroLineBorderDash: [3, 4]
                },
                ticks: {
                    display: true,
                    max: 100,
                    stepSize: 20,
                    fontColor: "black",
                    fontSize: 13,
                    padding: 10
                }
            }],
        }
    };
    revenueChartColors: Array<any> = [
        {
            backgroundColor: "white",
            borderColor: "#27570c",
            pointBackgroundColor: "#27570c",
            pointBorderColor: "blue",
            pointHoverBackgroundColor: "#27570c",
            pointHoverBorderColor: "#27570c"
        }
    ];
    revenueChartType = 'line';


    // donut
    customersChartLabels: string[] = ['PREMNAGAR', 'BHATGAON', 'SITAPUR (ST)'];
    customersChartData: number[] = [350, 450, 100];
    customersChartColors: Array<any> = [{
        backgroundColor: ["#00c9a7", "#886cff", "#ffc107"],
        pointBackgroundColor: ["#00c9a7", "#886cff", "#ffc107"]
    }];
    customersChartOptions: any = {
        cutoutPercentage: 75,
        maintainAspectRatio: false
    }
    customersChartType = 'doughnut';

    // getGlobalFilters(type?) {
    //     console.log(type);
    //     if(this.globalStaticDataset[type][0]){
    //         return
    //     }else{
    //         if (type == 'Assembly' || type == 'District' || type == 'Loksabha' || type == 'District') {
    //             this.global.globalMasterFilter(type)
    //         } else if ('Enrollers' || 'Candidates') {
    //             this.global.globalMasterUser(type)
    //         }
    //     }

    // }



    getGlobalFilters(type, model_name?, event?) {
        var search_param: any
        if (!event) {
            if (this.globalStaticDataset[type][0]) {
                return
            }
            search_param: null

        } else {
            search_param = {
                "search_param": event.target.value
            }
        }


        // console.log(type);
        // if(this.globalStaticDataset[type][0]){
        //     return
        // }else{
        //     if (type == 'Assembly' || type == 'District' || type == 'Loksabha' || type == 'District') {
        //         this.global.globalMasterFilter(type)
        //     } else if ('Enrollers' || 'Candidates') {
        //         this.global.globalMasterUser(type)
        //     }
        // }

    }


    getStaticDataFunction(type, model_name, search_param) {
        if (model_name == "user") {
            this.http.getGlobalUser(type, search_param).subscribe((res: any) => {
                this.globalStaticDataset[type] = res.data
            })
        } else {
            this.http.getGlobalMaster(type, search_param).subscribe((res: any) => {
                this.globalStaticDataset[type] = res.data
            })
        }
    }

    getArray(data) {
    }


    verifyFunction(type) {
        // console.log(this.globalStaticDataset)
        this.globalStaticDataset[type] = this.global[type]
    }
}
