export interface Message {
  id: number;
  sender: "bot" | "user";
  text: string;
}