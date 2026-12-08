export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ControlSize = 'sm' | 'md' | 'lg';
export type Tone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';

export interface Choice {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface CommandItem {
  id: string;
  label: string;
  description?: string;
  keywords?: readonly string[];
  shortcut?: string;
  disabled?: boolean;
}

export type FileKind = 'note' | 'folder' | 'sheet' | 'canvas' | 'pdf' | 'memo' | 'board';

export interface TableColumn {
  id: string;
  heading: string;
  align?: 'start' | 'center' | 'end';
  rowHeader?: boolean;
  sortable?: boolean;
}

export interface CalendarDay {
  date: Date;
  key: string;
  inMonth: boolean;
  today: boolean;
}
