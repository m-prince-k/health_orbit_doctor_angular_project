import { Component, inject, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
    selector: 'app-dr-consultation',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './dr-consultation.component.html',
    styleUrl: './dr-consultation.component.scss',
})
export class DrConsultationComponent implements OnInit {
    
    private dialogRef = inject(MatDialogRef<DrConsultationComponent>, { optional: true });

    constructor() { }
    ngOnInit(): void {

    }

    close(value:boolean){
        this.dialogRef?.close(value);
    }

    showDetail(){
        this.close(true);
    }

}
