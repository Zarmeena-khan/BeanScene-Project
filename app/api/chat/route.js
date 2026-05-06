import { COFFEE_SYSTEM_PROMPT } from '@/lib/gemini';

export async function POST(request) {
  try {
    const { message, history } = await request.json();

    if (!message || typeof message !== 'string') {
      return Response.json(
        { error: 'Invalid message' },
        { status: 400 }
      );
    }

    const GROQ_API_KEY = process.env.GROQ_API_KEY;

    if (!GROQ_API_KEY) {
      console.error('GROQ_API_KEY not found in environment variables');
      return Response.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    // Prepare conversation history for Groq (OpenAI format)
    const conversationHistory = [
      ...(history || []).map(msg => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.parts ? msg.parts[0].text : msg.content
      })),
      { role: 'user', content: message }
    ];

    // Call Groq API
    const response = await fetch(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: COFFEE_SYSTEM_PROMPT },
            ...conversationHistory
          ],
          max_tokens: 300,
          temperature: 0.8
        })
      }
    );

    if (!response.ok) {
      let errorData;
      try {
        errorData = await response.json();
      } catch (err) {
        console.error('Groq API error parsing error body:', err);
      }

      console.error('Groq API error:', errorData || response.statusText);
      return Response.json(
        {
          error: errorData?.error || errorData?.message || 'Failed to get response from AI',
          details: errorData,
        },
        { status: response.status }
      );
    }

    const data = await response.json();

    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      console.error('Groq API response missing choices:', data);
      return Response.json(
        { error: 'No response generated', details: data },
        { status: 500 }
      );
    }

    const reply = data.choices[0].message.content;

    if (!reply || typeof reply !== 'string') {
      console.error('Groq API reply missing or invalid:', data);
      return Response.json(
        { error: 'Invalid response from AI', details: data },
        { status: 500 }
      );
    }

    return Response.json({
      reply,
      success: true,
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
