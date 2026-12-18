import { business, services } from '../data/business.js'

const rules = [
  { test: /\b(hello|hi|hey|good (morning|afternoon|evening))\b/i, reply: () => `Hello! Welcome to ${business.name}. How can I help you today?` },
  { test: /how can (you|i)|what can you (do|help)|\bhelp\b/i, reply: () => `I can tell you about our services, how to get a quote, our hours and how to contact us. Which would you like?` },
  { test: /service|offer|do you (do|mow|plant)/i, reply: () => `We offer: ${services.map((s) => s.title.toLowerCase()).join(', ')}.` },
  { test: /quote|price|cost|estimate/i, reply: () => `You can request a quote on the "Get a quote" page. Tell us the service and the approximate size of your garden and we will follow up.` },
  { test: /hour|open|when/i, reply: () => `We are open ${business.hours}.` },
  { test: /contact|phone|call|email|address/i, reply: () => `You can reach us on ${business.phone} or at ${business.email}.` },
  { test: /thank/i, reply: () => `You're welcome! Anything else I can help with?` },
  { test: /\b(bye|goodbye)\b/i, reply: () => `Goodbye, and happy gardening!` },
]

const fallback = `I'm not sure about that yet. I can help with our services, quotes, hours and contact details.`

// Stands in for a real LLM so the UI works without a backend.
export async function mockLLM(messages) {
  const last = [...messages].reverse().find((m) => m.role === 'user')?.content ?? ''
  await new Promise((resolve) => setTimeout(resolve, 600))
  return (rules.find((rule) => rule.test.test(last))?.reply() ?? fallback)
}
