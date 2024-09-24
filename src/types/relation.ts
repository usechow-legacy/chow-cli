export default interface Relation {
  id: number;
  physical_name: string;
  display_field: string;
  relation_type: string;
  destination_model: string;
  relation_table: string;
}
