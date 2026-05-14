import API from "./api";

export interface ChatSection {
  heading: string;
  items: string[];
}

export interface ChatLink {
  label: string;
  url: string;
}

export interface ChatAction {
  label: string;
  type: "link" | "message";
  value: string;
}

export interface ChatResponse {
  intent: string;
  title: string;
  message: string;
  sections: ChatSection[];
  links: ChatLink[];
  source: string;
  suggestions?: string[];
  actions?: ChatAction[];
}

export const sendMessage = async (message: string): Promise<ChatResponse> => {
  const res = await API.post("/chat/message", { message });
  return res.data.data.response;
};
