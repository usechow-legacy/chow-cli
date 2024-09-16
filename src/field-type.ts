import { JSONSchema } from "json-schema-to-typescript";

export type Field2JsonSchema = {
  id?: number;
  jsonSchema?: JSONSchema;
};

export enum FieldTypeEnum {
  TEXT = 0,
  FORMATTED_TEXT = 1,
  EMAIL = 2,
  HIDDEN_TEXT = 3,
  NUMBER = 4,
  DATE = 5,
  MEDIA = 6,
  RELATION = 7,
  DECIMAL_NUMBER = 8,
  BOOLEAN = 9,
}

export const fieldTypes: Field2JsonSchema[] = [
  {
    id: FieldTypeEnum.TEXT,
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.FORMATTED_TEXT,
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.EMAIL,
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.HIDDEN_TEXT,
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.NUMBER,
    jsonSchema: { type: "number" },
  },
  {
    id: FieldTypeEnum.DATE,
    jsonSchema: { type: "string" },
  },
  {
    id: FieldTypeEnum.MEDIA,
    jsonSchema: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "number" },
          name: { type: "string" },
          resource_name: { type: "string" },
          description: { type: "string" },
          media_type_id: { type: "number" },
          size: { type: "string" },
          created_at: { type: "string" },
          updated_at: { type: "string" },
          url: { type: "string" },
        },
        additionalProperties: false,
        required: [
          "id",
          "name",
          "resource_name",
          "media_type_id",
          "size",
          "url",
        ],
      },
    },
  },
  {
    id: FieldTypeEnum.RELATION,
    jsonSchema: { type: "object" }, //todo: add properties
  },
  {
    id: FieldTypeEnum.DECIMAL_NUMBER,
    jsonSchema: { type: "number" },
  },
  {
    id: FieldTypeEnum.BOOLEAN,
    jsonSchema: { type: "boolean" },
  },
];

export const getFieldTypeById = (id: number) => {
  const fieldType = fieldTypes.find((fieldType) => fieldType.id === id);
  if (!fieldType) {
    console.error(`Field type with id ${id} not found`);
    throw new Error(`Field type with id ${id} not found`);
  }
  return fieldType;
};
