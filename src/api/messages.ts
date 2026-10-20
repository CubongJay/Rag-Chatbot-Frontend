import axios from "axios";
import { axiosClient } from "./axiosClient";
import type {
  CreateMessageRequest,
  MessagePairResponse,
  PaginatedMessagesApi,
  PaginatedMessages
} from "../models/message";
import { toMessagePairResponse, toMessage } from "../mappers/message.mapper";

export async function createMessageApi(
  sessionId: string,
  request: CreateMessageRequest
): Promise<MessagePairResponse> {
  try {
    const response = await axiosClient.post<MessagePairResponse>(
      `/sessions/${sessionId}/messages/`,
      request
    );
    return toMessagePairResponse(response.data);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || error.message);
    }
    throw new Error("Failed to create message");
  }
}

export async function getMessagesApi(
  sessionId: string,
  page: number = 1,
  size: number = 10
): Promise<PaginatedMessages> {
  try {
    const response = await axiosClient.get<PaginatedMessagesApi>(
      `/sessions/${sessionId}/messages/`,
      {params: {page, size}}
    );
    return {
      items:  response.data.items.map(toMessage),
      pagination: response.data.pagination,
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || error.message);
    }
    throw new Error("Failed to get messages");
  }
}
