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

  constructor(public globalfunction: GlobalService, private http: HttpService, private message: NzMessageService) { }

  ngOnInit(): void {
    this.getTableListEnroller()
  }
  getTableListEnroller(tableFilter?) {
    this.api_call_loader['listLoader'] = true
    let data = {}
    if (tableFilter) {
      this.page = tableFilter.pageIndex;
      this.globalPageSize = tableFilter.pageSize;
    } else {
      this.page = 1;
      this.globalPageSize = 30;
    }
    this.http.getGlobalUser('Enroller').subscribe((res: any) => {
      if (res?.success) {
        this.api_call_loader['listLoader'] = false
        this.enrollerTableList = res?.data
      } else {
        this.api_call_loader['listLoader'] = false
      }
    })

  }
  
  resetFilter() {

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
    console.log(this.indeterminate);
  }

  onItemChecked(id: number, checked: boolean): void {
    console.log(id, this.setOfCheckedId);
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
