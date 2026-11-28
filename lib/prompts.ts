import catalog from "../data/prompts.json";

export type Audience = "filmmaker" | "student";

interface VariableBase {
  key: string;
  label: string;
}

interface SelectVariable extends VariableBase {
  type: "select";
  options: string[];
}

interface TextVariable extends VariableBase {
  type: "text" | "textarea";
  placeholder: string;
}

export interface Prompt {
  id: string;
  slug: string;
  audience: Audience;
  category: string;
  title: string;
  targetModels: string[];
  isPro: boolean;
  description: string;
  template: string;
  variables: (SelectVariable | TextVariable)[];
  beforeExample: string;
  afterExample: string;
}

export const prompts = catalog as Prompt[];
