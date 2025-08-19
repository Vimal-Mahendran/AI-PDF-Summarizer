
"use server";

import API from "./api";
import { handleApiError } from "./api_error";


export const sendMessageToBot = async (message: string,conversationId:string) => {
 
  try {
    const res = await API.post("/api/chat/conversation", {
      "message":message,
      "conversation_id":conversationId
    });

    const responseData = res.data?.data;
    const setCookieHeader = res.headers['set-cookie'];
 
    
    return {
      message: responseData?.message || "No response",
      cookies: setCookieHeader
    
    };
  } catch (error) {
    
    handleApiError(error);

  }
};






