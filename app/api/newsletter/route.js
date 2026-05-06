// In-memory storage for newsletter emails
let newsletterSubscribers = [];

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== 'string') {
      return Response.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return Response.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Check if already subscribed
    if (newsletterSubscribers.includes(email)) {
      return Response.json(
        { success: true, message: 'Already subscribed!' },
        { status: 200 }
      );
    }

    // Add to subscribers
    newsletterSubscribers.push(email);

    // In a real app, you'd save this to a database
    console.log('New newsletter subscriber:', email);

    return Response.json({
      success: true,
      message: 'Successfully subscribed to BeanScene newsletter!',
    });
  } catch (error) {
    console.error('Newsletter API error:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  // Returns subscriber count (for admin/analytics)
  return Response.json({
    subscribersCount: newsletterSubscribers.length,
  });
}
