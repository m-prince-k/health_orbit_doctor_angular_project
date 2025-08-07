export interface ChangelogRawEntry {
    id: number;
    version: string;
    platform: string;
    change_log: ChangeLogEntry[];
    notify_users: boolean;
    notify_message: string;
    notify_duration_days: number;
    created_at: string;
    updated_at: string;
  }
  
  export interface ChangeLogEntry {
    title: string;
    data: string;
  }
  
  export interface ChangelogResponse {
    message: string;
    status: number;
    data: ChangelogRawEntry[];
  }
  
  // export interface ChangelogEntry {
  //   id: number;
  //   version: string;
  //   change_log: string;
  //   notify_message: string;
  //   platform: string;
  //   created_at: string;
  //   updated_at: string;
  
  //   // Optional: Derived or mapped fields
  //   type?: string;
  //   title?: string;
  //   description?: string;
  //   date: string; 
  //   changes?: {
  //     title: string;
  //     description: string;
  //     type: string;
  //     isNew: boolean;
  //   }[];
  // }
  
  export interface ChangelogEntry {
    id: number;
    version: string;
    change_log: ChangeLogEntry[];
    notify_message: string;
    platform: string;
    created_at: string;
    updated_at: string;
  
    date: string; 
    changes?: {
      title: string;
      description: string;
      isNew: boolean;
    }[];
  }