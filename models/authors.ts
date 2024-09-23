/*
	DO NOT MODIFY IT BY HAND!
*/

export interface Authors {
  image: {
    id: number;
    name: string;
    resource_name: string;
    description?: string;
    media_type_id: number;
    size: string;
    created_at?: string;
    updated_at?: string;
    url: string;
  }[];
  full_name: string;
  bio: string;
}
