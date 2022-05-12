import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalService } from 'src/app/service/global.service';
import { HttpService } from 'src/app/service/http.service';

@Component({
  selector: 'app-enroller-list',
  templateUrl: './enroller-list.component.html',
  styleUrls: ['./enroller-list.component.css']
})
export class EnrollerListComponent implements OnInit {
  searchValue
  enrollerTableList: any = []
  total_count: any
  page = 1
  globalPageSize = 30
  setOfCheckedId = new Set<number>();
  checked: any
  indeterminate: any
  checkedEnrollerList: any = []
  api_call_loader = {
    'table': false
  }
  currentZone:any
  _currLoksabha : any
  _currDistrict : any
  _currAssembly : any
  _currCandidate : any
  constructor(public globalfunction: GlobalService, private http: HttpService, private message: NzMessageService) { }

  ngOnInit(): void {
    this.getTableListEnroller()
  }

  getTableListEnroller(tableFilter?) {
    this.api_call_loader['listLoader'] = true
    this.enrollerTableList = []
    let data = {}
    if (tableFilter) {
      this.page = tableFilter.pageIndex;
      this.globalPageSize = tableFilter.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    } else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if(this.searchValue){
      data['page'] = 1
      data['search_param'] = this.searchValue
    }
     if(this.currentZone){
       data['zone'] = this.currentZone
     }
     if(this._currLoksabha){
      data['loksabha'] = this._currLoksabha
     }
     if(this._currDistrict){
      data['district'] = this._currDistrict
     }
     if(this._currAssembly){
      data['assembly'] = this._currAssembly
     }
     if(this._currCandidate){
      data['candidate'] = this._currCandidate
     }

    // data = this.globalfunction.globalEncryptionFunction(data)
    this.http.getGlobalUser('Enroller',data).subscribe((res: any) => {
      if (res?.success) {
        this.api_call_loader['listLoader'] = false
        this.enrollerTableList = res?.data
        this.total_count = res?.total_count
        // console.log(this.total_count);
        
      } else {
        this.api_call_loader['listLoader'] = false
      }
    })

  }

  resetFilter() {
    this._currLoksabha = null 
    this._currDistrict = null
    this._currAssembly = null
    this._currCandidate = null
    this.currentZone = null
    this.searchValue = null
    this.page = 1
    this.globalPageSize = 30
    this.getTableListEnroller()
  }

  getAssemblyName(data) {
    let names = []
    data.forEach(element => {
      names.push(element?.name + ' ')
    });
    return names.toString()
  }

  refreshCheckedStatus(): void {
    const listOfEnabledData = this.enrollerTableList.filter(({ disabled }) => !disabled);
    this.checked = listOfEnabledData.every(({ id }) => this.setOfCheckedId.has(id));
    this.indeterminate = listOfEnabledData.some(({ id }) => this.setOfCheckedId.has(id)) && !this.checked;
    // console.log(this.indeterminate);
  }

  onItemChecked(id: number, checked: boolean): void {
    // console.log(id, this.setOfCheckedId);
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
  checkSelectedStatus() {
    this.checkedEnrollerList = Array.from(this.setOfCheckedId);
    if (this.checkedEnrollerList.length > 0) {
      return false
    } else {
      return true
    }
  }
}
