import dotenv from "dotenv";
import { getFieldTypeById } from "./field-type";
import { compile, JSONSchema } from "json-schema-to-typescript";
import { writeFileSync } from "fs";

dotenv.config();

const apiKeyNames = ["CHOW_API_KEY", "CHOW_KEY", "CHOW_API"];
const apiKeyName: string = apiKeyNames.find((key) => process.env[key]) || "";

if (apiKeyName !== "") {
  const apiKey = process.env[apiKeyName];
  console.log(apiKey);
} else {
  console.error("No API key found");
}

const response = {
  id: 3,
  logical_name: "Authors",
  physical_name: "authors",
  description: "Authors table",
  section_id: null,
  created_at: "2024-09-02T18:29:49.492Z",
  updated_at: "2024-09-02T18:29:49.492Z",
  fields: [
    {
      id: 3,
      logical_name: "Image",
      physical_name: "image",
      description: "Author's profile image",
      type: 6,
      model_id: 3,
      placeholder: "",
      required: true,
      multiple_values: false,
      created_at: "2024-09-03T14:14:40.518Z",
      updated_at: "2024-09-03T14:14:40.518Z",
    },
    {
      id: 4,
      logical_name: "Full name",
      physical_name: "full_name",
      description: "Author's full name",
      type: 0,
      model_id: 3,
      placeholder: "John Doe",
      required: true,
      multiple_values: false,
      created_at: "2024-09-03T14:16:27.722Z",
      updated_at: "2024-09-03T14:16:27.722Z",
    },
    {
      id: 5,
      logical_name: "Bio",
      physical_name: "bio",
      description: "Auhtor's Bio",
      type: 0,
      model_id: 3,
      placeholder: "Type your bio",
      required: true,
      multiple_values: false,
      created_at: "2024-09-03T14:18:03.075Z",
      updated_at: "2024-09-03T14:18:03.075Z",
    },
  ],
};

const jsonSchema: JSONSchema = {
  properties: Object.fromEntries(
    response.fields
      .map((field) => {
        const propSchema = getFieldTypeById(field.type).jsonSchema;
        if (propSchema) {
          return [field.physical_name, propSchema];
        }
        return undefined;
      })
      .filter((field) => field !== undefined)
  ),
  required: response.fields
    .filter((field) => field.required)
    .map((field) => field.physical_name),
  additionalProperties: false,
};

compile(jsonSchema, response.physical_name, {
  bannerComment: "/*\n\tDO NOT MODIFY IT BY HAND!\n*/",
}).then((ts) => {
  writeFileSync(`src/${response.physical_name}.ts`, ts);
});
