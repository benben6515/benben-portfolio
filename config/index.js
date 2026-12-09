export const CHAT_API_URL = process.env.CHAT_API_URL
export const CHAT_API_KEY = process.env.CHAT_API_KEY
export const CHAT_MODEL = process.env.CHAT_MODEL || 'GLM-5.3-Flash'

// Shared by the terminal client and /api/chat so the client never sends a user message longer than the API accepts.
export const CHAT_MESSAGE_MAX_LENGTH = 2000
export const CHAT_HISTORY_LIMIT = 16

// Assistant replies come from max_tokens, so they can be longer than what a visitor types.
export const CHAT_ASSISTANT_MAX_LENGTH = 8000

// Canonical origin used by meta tags; keep public/robots.txt and public/sitemap.xml in sync with it.
export const SITE_URL = 'https://benben-portfolio.vercel.app'
