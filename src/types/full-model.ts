import Field from "./field";

export default interface FullModel {
  id: number;
  logical_name: string;
  physical_name: string;
  description: string;
  section_id: number;
  created_at: string;
  updated_at: string;
  fields: Field[];
}
