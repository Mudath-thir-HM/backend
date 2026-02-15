export type Move = "rock" | "paper" | "scissors";
export type GameStatus = "waiting" | "active" | "finished";

export interface AuthenticatedUser {
  id: string;
  username: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export type WSMessageType = "join_queue" | "make_move" | "leave_queue";

export interface WSMessage {
  type: WSMessageType;
  payload?: {
    move?: Move;
  };
}
