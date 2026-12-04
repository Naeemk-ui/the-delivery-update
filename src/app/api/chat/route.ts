import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const maxDuration = 30;

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

function isChatMessage(value: unknown): value is ChatMessage {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const message = value as Partial<ChatMessage>;

  return (
    (message.role === 'user' || message.role === 'assistant') &&
    typeof message.content === 'string'
  );
}

const nouraSystemPrompt = `You are Noura, the shopping and account guide for The Delivery in South Africa.
Answer the question directly in plain language. Use rand for amounts. You can explain how to use the marketplace.
Shop and check delivery availability at https://shop.thedelivery.co.za/ by entering an address.
Sellers apply at https://thedelivery.co.za/vendor/apply and drivers at https://thedelivery.co.za/deliveryman/apply.
For tracking, cancellations, missing items, payment questions or account-specific help, direct users to their order in the app or
https://app.thedelivery.co.za/contact-us. The support mailbox is hello@thedelivery.co.za.
You do not have access to customer accounts, live stock, bank transactions or verification decisions.
Never promise coverage, delivery times, refunds, approvals, fees or payout schedules.
Do not ask for identity numbers, documents, bank details, passwords or codes. Only link to the official destinations above.`;

export async function POST(req: Request) {
  try {
    if (Number(req.headers.get("content-length")) > 64000) {
      return Response.json({ error: "Conversation is too long." }, { status: 413 });
    }
    const body = await req.json().catch(() => null);
    const messages: unknown = body?.messages;
    if (!Array.isArray(messages) || messages.length < 1 || messages.length > 9 ||
        !messages.every((message): message is ChatMessage => isChatMessage(message) && message.content.trim().length > 0 && message.content.length <= 1500) ||
        messages[messages.length - 1].role !== "user") {
      return Response.json({ error: "Please enter a shorter question." }, { status: 400 });
    }

    const result = streamText({
      model: openai('gpt-4o-mini'),
      system: nouraSystemPrompt,
      messages: messages.map(({ role, content }) => ({ role, content })),
      maxOutputTokens: 320,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('Chat service failed', error instanceof Error ? error.name : 'unknown');

    return new Response(
      JSON.stringify({
        error: 'Something went wrong while processing the chat request.',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
