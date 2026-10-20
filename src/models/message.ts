export type UUID = string;

export enum MessageType {
  USER = "user",
  ASSISTANT = "assistant",
}
export interface MessageResponse {
  id: UUID;
  sessionId: UUID;
  sender: string;
  content: string;
  messageType: MessageType;
  timestamp: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface MessageResponseApi {
  id: UUID;
  session_id: UUID;
  sender: string;
  content: string;
  message_type: MessageType;
  time_stamp: number;
  created_at: string;
  updated_at: string;

}


export interface PaginationMetaApi {
    page: number;
    size: number;
    total: number;
    pages: number;
}

export interface PaginatedMessagesApi {
    items: MessageResponseApi[];
    pagination: PaginationMetaApi;
}

export interface PaginatedMessages {
    items: MessageResponse[];
    pagination: PaginationMetaApi;
}

export interface CreateMessageRequest {
  sender: string;
  content: string;
  messageType: MessageType;
}

export interface MessagePairResponse {
  userMessage: MessageResponse;
  assistantMessage: MessageResponse;
}

export interface Message {
  role: string;
  content: string;
}
