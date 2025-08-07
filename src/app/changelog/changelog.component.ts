import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatChipsModule } from '@angular/material/chips';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { ChangelogService } from './service/changelog.service';
import { ChangelogEntry, ChangelogResponse } from './models/changelog.model';
import { catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-changelog',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatExpansionModule,
    MatChipsModule
  ],
  templateUrl: './changelog.component.html',
  styleUrls: ['./changelog.component.scss'],
  animations: [
    trigger('slideAnimation', [
      state('collapsed', style({
        maxHeight: '0',
        overflow: 'hidden',
        opacity: 0
      })),
      state('expanded', style({
        maxHeight: '1000px',
        opacity: 1
      })),
      transition('collapsed <=> expanded', [
        animate('0.4s cubic-bezier(0.4, 0.0, 0.2, 1)')
      ])
    ])
  ]
})



export class ChangelogComponent implements OnInit {
  @Input() currentVersion: string = '1.7.0';
  @Input() showVersionBadge: boolean = true;
  @Input() maxEntries: number = 10;
  @Input() showFullChangelog: boolean = false;

  changelogData: ChangelogEntry[] = [];
  expandedVersions: Set<string> = new Set();
  loading: boolean = false;
  error: string | null = null;

  constructor(private changelogService: ChangelogService,
      private route: ActivatedRoute

  ) {}

  /**
   * Lifecycle hook called once the component has been initialized.
   * Triggers the loading of changelog data from the backend service.
   */
  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
    if (params['version']) {
      this.currentVersion = params['version'];
    }
    this.loadChangelogData();
  });
  }

  /**
   * Fetches changelog data from the service.
   * Handles loading state, error reporting, and transforms response data
   * into UI-friendly ChangelogEntry objects. Marks only the latest version as "new".
   */
  loadChangelogData(): void {
    this.loading = true;
    this.error = null;

    this.changelogService.getAllUserVersions()
      .pipe(
        catchError(error => {
          this.error = 'Failed to load changelog data. Please try again later.';
          return of({ data: [] } as unknown as ChangelogResponse);
        }),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((response: ChangelogResponse) => {
        if (response.data && response.data.length > 0) {
          const entries = response.data.map((item, index) => {
            // Handle both old string format and new array format
            let changeLogDisplay: { title: string; data: string }[] = [];
            if (Array.isArray(item.change_log)) {
              // New format: change_log is an array of objects with title and data
              changeLogDisplay = item.change_log;
            } else if (typeof item.change_log === 'string') {
              // Old format: change_log is a string - convert to array format for display
              changeLogDisplay = [{
                title: 'Changes',
                data: item.change_log
              }];
            }

            // Create a modified item with the processed change_log
            const processedItem = {
              ...item,
              change_log: changeLogDisplay
            };

            return this.transformEntry(processedItem, index === 0);
          });
          this.changelogData = entries;
          this.expandedVersions.add(entries[0].version); 
        }
      });
  }

  /**
   * TrackBy function for ngFor to optimize rendering by version string.
   */
  trackByVersion(index: number, item: ChangelogEntry): string {
    return item.version;
  }

  /**
   * Converts raw changelog API data into a ChangelogEntry object.
   * Optionally marks the first/latest entry as new.
   */
  transformEntry(raw: any, isNew: boolean = false): ChangelogEntry {
    // Handle both old string format and new array format
    let changes = [];
    
    if (Array.isArray(raw.change_log)) {
      // New format: change_log is an array of objects with title and data
      changes = raw.change_log.map((entry: any) => ({
        title: entry.title,
        description: entry.data,
        isNew: isNew
      }));
    } else if (typeof raw.change_log === 'string') {
      // Old format: change_log is a string
      changes = [{
        title: 'Changes',
        description: raw.change_log,
        isNew: isNew
      }];
    }

    return {
      version: raw.version,
      date: raw.created_at,
      platform: raw.platform,
      id: raw.id,
      change_log: raw.change_log,
      notify_message: raw.notify_message,
      created_at: raw.created_at,
      updated_at: raw.updated_at,
      changes: changes
    };
  }

  /**
   * Splits a raw changelog string into multiple sentences or bullet points.
   * This function is currently unused in the rendering.
   */
  splitToPoints(changeLog: string): string[] {
    if (!changeLog) return [];
    return changeLog
      .split(/[\.,]| and /g)
      .map(s => s.trim())
      .filter(s => s.length > 5)
      .map(s => this.capitalizeFirstLetter(s) + (s.endsWith('.') ? '' : '.'));
  }

  /**
   * Capitalizes the first letter of a given string, if present.
   */
  capitalizeFirstLetter(text: string): string {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  /**
   * Toggles a version card's expansion state when the header is clicked.
   */
  toggleVersion(version: string): void {
    this.expandedVersions.has(version)
      ? this.expandedVersions.delete(version)
      : this.expandedVersions.add(version);
  }

  /**
   * Checks whether a particular version is currently expanded.
   */
  isExpanded(version: string): boolean {
    return this.expandedVersions.has(version);
  }

  /**
   * Converts a date string into a localized human-readable format.
   * Falls back to 'N/A' if the date string is invalid.
   */
  formatDate(dateString: string): string {
    const date = new Date(dateString.replace(' ', 'T')); 
    return isNaN(date.getTime()) ? 'N/A' : date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}