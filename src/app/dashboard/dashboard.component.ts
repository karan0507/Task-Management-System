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
    lastupdatedDatetime = new Date()
    defaultTable = ['something']
    globalStaticDataset = {
        "Enroller": [],
        "Candidate": [],
        "Zone": [],
        "Loksabha": [],
        "District": [],
        "Assembly": [],
    }

    lasthourstoFilter : any

    lineChartData: any[] = [
        {
          data: [4, 6, 7, 3, 10, 8, 6, 3, 7, 5, 9, 11],
          label: "Votes"
        }
    ];

    lineChartLabels: string[] = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
    ];
    lineChartOptions: any = {
        responsive: true,
        scales: {
            xAxes: [{
                type: 'time',
                time: {
                    displayFormats: {
                        quarter: 'MMM D MMM YYYY'
                    }
                }
            }]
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
    lineChartLegend = false;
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
        { header: "Total No. Of Votes", value: 0 },
        { header: "Total Sync Enrollers", value: 0 },
        { header: "Total Sync Payment Amount", value: '' },
        { header: "Total Sync Payment Count", value: 0 },
        { header: "Total Sync Unpaid Amount", value: '' },
        { header: "Total Sync Unpaid Count", value: 0 }
    ]
    constructor(private http: HttpService,public message: NzMessageService, public global: GlobalService, private colorConfig: ThemeConstantService) { }

    ngOnInit(): void {
        this.getGraphData(null)
        this.getTotalCountVotes()
    }


    getGraphData(lasthourstoFilter) {
        if(!lasthourstoFilter){
            lasthourstoFilter = 0
        }
        var filter_data = {'last_hours': lasthourstoFilter}
        this.http.getDashboardGraphCount(filter_data).subscribe((res: any) => {
            if (res?.success) {
                this.generateGraphData(res.data)
            }else{
                this.message.error(res?.message)
            }
        })
    }

    getTotalCountVotes() { 
        this.http.getDashboardApiCount().subscribe((res: any) => {
            if (res?.success) {
                // this.matricsData = []
                // this.matricsData = res?.data
                var total_vote = (res?.dataset?.total_vote_count / 4).toString()
                this.matricsData[0]['value'] = parseInt(total_vote)
                this.lastupdatedDatetime = res?.dataset?.last_updated
                this.matricsData[1]['value'] = res?.dataset?.total_sync_enroller
                this.matricsData[2]['value'] = "₹" + (res?.dataset?.total_sync_paid_amount).toString()
                this.matricsData[3]['value'] = res?.dataset?.total_sync_paid_count
                this.matricsData[4]['value'] = "₹" + (res?.dataset?.total_sync_unpaid_amount).toString()
                this.matricsData[5]['value'] = res?.dataset?.total_sync_unpaid_count
                this.matricsData[6]['value'] = res?.dataset?.total_sync_votes ? res?.dataset?.total_sync_votes : 0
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



    // generateGraphData(section){
    //     var dataset = []
    //     for(var i in this.realTimeVotesData){
    //         if(this.realTimeVotesData[i][section]){
    //             dataset.push(this.realTimeVotesData[i][section])
    //         }
    //     }

    //     return dataset
    // }



    // pushGraphData(data){
    //     // this.lineChartData = [
    //             //     { data: [65, 59, 80, 81, 56, 55, 40], label: 'Votes' },
    //             //     { data: [28, 48, 40, 19, 86, 27, 90], label: 'Time' }
    //             // ];
    //     for(var i in data){
    //         if(data[i]['vote_count']){
    //             this.lineChartData[0]['data'].push(data[i]['vote_count'])
    //         }
    //     }
    // }

    // contruct the graph as per data
  generateGraphData(graph_data) {
    this.lineChartLabels = graph_data.map((val) => {
      return val.end_date;
    });
    this.lineChartData = [
      {
        data: graph_data.map((val) => {
          return val.vote_count;
        }),
        label: "Votes",
      }, {
        data: graph_data.map((val) => {
          return val.end_date;
        }),
        label: "Time",
      },
     
    ];
  }


  refreshallFilters(){
    this.lasthourstoFilter = null
    this.getGraphData(null)
    this.getTotalCountVotes()
  }
}
