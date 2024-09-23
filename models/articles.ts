/*
	DO NOT MODIFY IT BY HAND!
*/

export interface Articles {
  title: string;
  description: string;
  cover: {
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
  author: {
    [k: string]: unknown;
  };
  content: string;
}
