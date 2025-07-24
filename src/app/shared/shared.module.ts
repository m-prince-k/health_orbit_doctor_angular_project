import { NgModule } from '@angular/core';
import { CommonModule, DatePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card'
import { MatInputModule } from '@angular/material/input'
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { LoaderComponent } from './loader/loader.component';
import { RouterModule } from '@angular/router';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSidenavModule, MatDrawerContent, MatDrawer, MatDrawerContainer } from '@angular/material/sidenav';
import { MatDialogContent, MatDialogModule } from '@angular/material/dialog'
import { TranscriptDialogeComponent } from './transcript-dialoge/transcript-dialoge.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatRadioModule, MatRadioGroup } from '@angular/material/radio';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSelectModule } from '@angular/material/select';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list'
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSortModule } from '@angular/material/sort';
import {ClipboardModule} from '@angular/cdk/clipboard';
import {MatMenuModule} from '@angular/material/menu';
import { MatChipsModule } from '@angular/material/chips';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatStepperModule} from '@angular/material/stepper';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { SuggestionBoxComponent } from './components/suggestion-box/suggestion-box.component';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {MatExpansionModule} from '@angular/material/expansion';
import { PatientFormComponent } from './components/patient-form/patient-form.component';
import { OverlayModule } from '@angular/cdk/overlay';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { CodesComponent } from '../doctor-conversation/dr-new-conversation/codes/codes.component';
@NgModule({
  declarations: [

  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
    MatGridListModule,
    MatTableModule,
    MatPaginatorModule,
    ScrollingModule,
    MatSidenavModule,
    MatDrawerContent,
    MatDrawer,
    MatDrawerContainer,
    MatDialogModule,
    MatSnackBarModule,
    MatSlideToggleModule,
    MatRadioModule,
    MatRadioGroup,
    MatDialogContent,
    MatSelectModule,
    MatToolbarModule,
    MatListModule,
    MatTooltipModule,
    MatSortModule,
    ClipboardModule,
    MatMenuModule,
    MatSlideToggleModule,
    UpperCasePipe,
    TitleCasePipe,
    DatePipe,
    MatChipsModule,
    MatAutocompleteModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatProgressSpinnerModule,
    MatProgressBarModule,
    MatExpansionModule,
    ReactiveFormsModule,
    MatChipsModule,
    OverlayModule,
    FormsModule,
    MatStepperModule,
    CodesComponent
  ],
  exports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
    MatGridListModule,
    MatTableModule,
    MatPaginatorModule,
    MatSidenavModule,
    MatDrawerContent,
    MatDrawer,
    MatDrawerContainer,
    MatDialogModule,
    MatSnackBarModule,
    MatRadioModule,
    MatRadioGroup,
    MatDialogContent,
    MatSlideToggleModule,
    MatSelectModule,
    MatToolbarModule,
    MatListModule,
    MatTooltipModule,
    MatSortModule,
    ClipboardModule,
    MatMenuModule,
    MatSlideToggleModule,
    UpperCasePipe,
    TitleCasePipe,
    DatePipe,
    MatChipsModule,
    MatAutocompleteModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatProgressSpinnerModule,
    MatProgressBarModule,
    MatExpansionModule,
    ReactiveFormsModule,
    OverlayModule,
    FormsModule,
    MatStepperModule,
    CodesComponent

  ]
})
export class SharedModule { }