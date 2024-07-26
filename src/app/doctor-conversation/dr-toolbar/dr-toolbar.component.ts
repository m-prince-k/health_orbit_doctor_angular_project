import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { Subject, takeUntil } from 'rxjs';
import { HistoryPayload } from '../../shared/modal/payload.modal';
import { PatientService } from '../../shared/services/patient.service';

@Component({
  selector: 'app-dr-toolbar',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './dr-toolbar.component.html',
  styleUrl: './dr-toolbar.component.scss'
})
export class DrToolbarComponent implements OnInit {

  @Output() showtranscript: EventEmitter<boolean> = new EventEmitter(false);
  @Output() showsummary: EventEmitter<boolean> = new EventEmitter(false);

  patientService = inject(PatientService)

  summary: boolean = false;
  templateList: any[] = [
    { id: 1, selected: false, name: "CHAP" },
    { id: 2, selected: false, name: "SOAP" }
  ];
  sessionList: any[] = [
    { id: 1, selected: false, name: "Session 1_GP-0103-HPRSC_0806" },
    { id: 2, selected: false, name: "Session 2_GP-0103-HPRSC_0807" },
    { id: 3, selected: false, name: "Session 3_GP-0103-HPRSC_0808" },
    { id: 4, selected: false, name: "Session 4_GP-0103-HPRSC_0809" },
  ];


  pagination: HistoryPayload = {
    search_key: '',
    search_column: '',
    // order:'',
    // order_by:'',
    page: 1,
    per_page: 10,
  }

  private $destroy = new Subject<void>();


  ngOnInit(): void {
this.fetchTemplate();
  }

  getSummary() {
    this.summary = true;
  }

  cancelSummary() {
    this.summary = false;
  }

  isIndeterminate(): boolean {
    if (this.sessionList.every(session => session.selected)) {
      return false;
    } else {
      return this.sessionList.some(session => session.selected);
    }
  }

  isAllChecked(): boolean {
    return this.sessionList.every(session => session.selected);
  }

  toggleAll(event: MatCheckboxChange) {
    this.sessionList.map((el: any) => { el.selected = event?.checked; });
  }

  getSelectedTemp(item: any) {
    const index = this.templateList.indexOf(item);
    this.templateList.forEach((el: any, i: number) => {
      if (index === i) {
        el.selected = true;
      } else {
        el.selected = false;
      }
    });
  }

  getSelectedSess(event: MatCheckboxChange, index: number) {
    this.sessionList[index].selected = event?.checked;
  }

  remove(item: any, type: string) {
    if (type === 'session') {
      const index = this.sessionList.indexOf(item);
      this.sessionList[index].selected = false;
    }
    if (type === 'templete') {
      this.templateList.map((el: any) => { el.selected = false; });
    }
  }

  closeMode() {
    this.summary = false;
  }

  Create() {
    this.summary = false;
    this.showsummary.emit(true);
    this.showtranscript.emit(false);
  }

  fetchTemplate(){
    const payload = { ...this.pagination, type: 1 }
    this.patientService.getPromptData(payload).pipe(takeUntil(this.$destroy)).subscribe({
      next: (response: any) => {
        if (response.data.length) {
          console.log(response?.data)
          this.templateList  = response?.data?.map((data:any)=>{
            return {
              id:data?.id,
              name:data?.key,
              selected:false
            }
          })
        }
      }
    })
  }

}
