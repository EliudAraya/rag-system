export type Role = "user" | "assistant" | "system" | "error";

export interface Message {
  id: string;
  role: Role;
  content: string;
}
