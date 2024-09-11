import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';

@Component({
    selector: 'app-dr-history',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './dr.history.component.html',
    styleUrl: './dr.history.component.scss',
})
export class DrHistoryComponent implements OnInit {

    historyList: any[] = [
        { id:1, name: "Show today’s appointments " },
        { id:2, name: "Show medical history of patientID " },
        { id:3, name: "Consultation summary of patient ID GP-10023-HPRSC Consultation summary of patient ID GP-10023-HPRSC " },
        { id:4, name: "Add new appointment for ID GP-0103-HPRSC Add new appointment for ID GP-0103-HPRSC " },
        { id:5, name: "Show all the active inpatients " },
        { id:6, name: "Add new appointment for ID GP-0103-HPRSC " }
    ];

    ngOnInit(): void {

    }

}
