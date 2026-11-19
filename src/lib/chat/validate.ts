// Validation de la conversation envoyée par le navigateur à /api/chat

export type ChatMessage = { role: 'user' | 'assistant'; content: string };

export const MAX_MESSAGES = 20;
export const MAX_CHARS = 1000;

export function validateMessages(messages: unknown): messages is ChatMessage[] {
  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > MAX_MESSAGES
  ) {
    return false;
  }
  // Alternance user / assistant, en commençant et en finissant par user.
  // Les réponses de l'assistant peuvent dépasser la limite des visiteurs.
  if (messages.length % 2 === 0) return false;
  return messages.every((message, index) => {
    const isUser = index % 2 === 0;
    return (
      message !== null &&
      typeof message === 'object' &&
      message.role === (isUser ? 'user' : 'assistant') &&
      typeof message.content === 'string' &&
      message.content.trim().length > 0 &&
      message.content.length <= (isUser ? MAX_CHARS : MAX_CHARS * 4)
    );
  });
}
