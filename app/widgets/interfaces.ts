export interface WidgetComponent {
  arr: string;
}

export interface Widget {
  name: string;
  createdDate: string;
  modifiedDate: string;
  modifiedBy: string;
  description: string;
  group: string;
  components: WidgetComponent[];
}
