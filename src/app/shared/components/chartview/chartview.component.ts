import { Component, ElementRef, Input, OnInit, Renderer2, SimpleChanges, ViewChild, inject } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { PatientService } from '../../services/patient.service';
import Chart, { ChartConfiguration, ChartType } from 'chart.js/auto';
import { DoctorService } from '../../services/doctor.service';
import { NgIf } from '@angular/common';
import { ToasterService } from '../../services/toaster.service';;

@Component({
    selector: 'app-chartview',
    imports: [SharedModule],
    templateUrl: './chartview.component.html',
    styleUrl: './chartview.component.scss'
})
export class ChartviewComponent {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

  @Input() chartData!: ChartConfiguration['data'];
  @Input() chartOptions: ChartConfiguration['options'] = {};
  @Input() chartType: ChartType = 'line';
  @Input() chartId: string = 'dynamicChart';

  private chartInstance!: Chart;
  ngAfterViewInit(){
    if (this.chartCanvas) {
      this.createChart();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['chartData'] && !changes['chartData'].firstChange ||
      changes['chartType'] && !changes['chartType'].firstChange
    ) {
      this.recreateChart(); // recreate when type or data changes
    }
  }

  createChart(): void {
    this.chartInstance = new Chart(this.chartCanvas.nativeElement, {
      type: this.chartType,
      data: this.chartData,
      options: this.chartOptions,
    });
  }

  recreateChart(): void {
    if (this.chartInstance) {
      this.chartInstance.destroy(); // destroy the old instance
    }
    this.createChart(); // create a new one
  }

  ngOnDestroy(): void {
    if (this.chartInstance) {
      this.chartInstance.destroy();
    }
  }
}
