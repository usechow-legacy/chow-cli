export default interface Project {
  id: number;
  logical_name: string;
  physical_name: string;
  logo_id: number;
  stripe_customer_id: string;
  active: boolean;
  created_at: string;
  updated_at: string;
}
