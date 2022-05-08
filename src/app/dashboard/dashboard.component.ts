import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
})

export class DashboardComponent implements OnInit {
    defaultTable = ['something']
    globalStaticDataset = {
        "Enrollers": [],
        "Candidates": [],
        "Zone": [],
        "Loksabha": [],
        "District": [],
        "Assembly": [],

    }

    leastAssemblyData = [
        {'name': 'Sufiyan', 'votes': 999, 'percentage': 30},
        {'name': 'Sufiyan', 'votes': 999, 'percentage': 30},
        {'name': 'Sufiyan', 'votes': 999, 'percentage': 30},
        {'name': 'Sufiyan', 'votes': 999, 'percentage': 30},
    ]

    bestAssemblydata = [
        {'name': 'Karan', 'votes': 834, 'percentage': 20},
        {'name': 'Karan', 'votes': 834, 'percentage': 20},
        {'name': 'Karan', 'votes': 834, 'percentage': 20},
        {'name': 'Karan', 'votes': 834, 'percentage': 20},
    ]


    analyticCardDataset = [
        {"heading": "Least Performing Assembly", "table_data": this.leastAssemblyData, 'icon': 'fall'},
        {"heading": "Best Performing Assembly", "table_data": this.bestAssemblydata, 'icon': 'rise'},

        {"heading": "Least Performing District", "table_data": this.bestAssemblydata, 'icon': 'fall'},
        {"heading": "Best Performing District", "table_data": this.bestAssemblydata, 'icon': 'fall'},

        {"heading": "Least Performing Candidates", "table_data": this.bestAssemblydata, 'icon': 'fall'},
        {"heading": "Best Performing Candidates", "table_data": this.bestAssemblydata, 'icon': 'fall'},

        {"heading": "Least Performing Enrollers", "table_data": this.bestAssemblydata, 'icon': 'fall'},
        {"heading": "Best Performing Enrollers", "table_data": this.bestAssemblydata, 'icon': 'fall'},

    ]
    constructor() { }

    ngOnInit(): void { }


    enrollerslist : any = [{id:1,name:'Sufiyan'},{id:2,name:'Shubham'},{id:3,name:'Karan'}];
}
