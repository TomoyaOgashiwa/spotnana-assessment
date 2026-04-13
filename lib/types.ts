export type Role = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
}

export type ApiErrorCode =
  | "INVALID_REQUEST"
  | "OPENAI_ERROR"
  | "INTERNAL_ERROR";

export interface ApiErrorResponse {
  error: string;
  code: ApiErrorCode;
}

export interface ApiSuccessResponse {
  content: string;
}
