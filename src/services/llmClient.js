import { mockLLM } from './mockLLM.js'

// Set VITE_LLM_ENDPOINT to the URL of your own backend route that calls the LLM provider.
// Keep provider API keys on that server: anything bundled into the browser is public.
// Contract:  POST { messages: [{ role: 'user' | 'assistant', content }] }  ->  { reply }
const endpoint = import.meta.env.VITE_LLM_ENDPOINT

export const usingMock = !endpoint

export async function askLLM(messages, signal) {
  if (!endpoint) return mockLLM(messages)

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
    signal,
  })
  if (!response.ok) throw new Error(`LLM request failed (${response.status})`)
  const { reply } = await response.json()
  if (typeof reply !== 'string') throw new Error('Unexpected LLM response')
  return reply
}
