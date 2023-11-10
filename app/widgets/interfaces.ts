export interface WidgetComponent {}

export interface Widget {
  name: string;
  createdDate: string;
  modifiedDate: string;
  description: string;
  group: string;
  components: WidgetComponent[];
}
