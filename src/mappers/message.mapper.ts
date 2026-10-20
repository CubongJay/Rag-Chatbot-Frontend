import type { MessageResponseApi, MessageResponse } from "../models/message";
export function toMessage(message: MessageResponseApi) : MessageResponse {
  return {
    id: message.id,
    sessionId: message.session_id,
    sender: message.sender,
    content: message.content,
    messageType: message.message_type,
    timestamp: message.time_stamp,
    createdAt: new Date(message.created_at),
    updatedAt: new Date(message.updated_at),
  };
}

export function toMessagePairResponse(messagePairResponse: any) {
  return {
    userMessage: toMessage(messagePairResponse.user_message),
    assistantMessage: toMessage(messagePairResponse.assistant_message),
  };
}
