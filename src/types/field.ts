import Relation from "./relation";

export default interface Field {
  id: number;
  logical_name: string;
  physical_name: string;
  description: string;
  type: number;
  model_id: number;
  placeholder: string;
  required: boolean;
  multiple_values: boolean;
  created_at: string;
  updated_at: string;
  relation?: Relation;
}
