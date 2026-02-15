
export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { service, urgency, name, phone, address, preferredTime, notes, lang } = data;

    // Server-side validation
    if (!name || !phone || !service) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), { 
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not configured');
      return new Response(JSON.stringify({ error: 'Server configuration error' }), { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const emailSubject = lang === 'ar' 
      ? `حجز جديد من ${name} - ${service}` 
      : `New Booking: ${name} - ${service}`;

    const emailText = `
New Booking Request from HomeServe Pro Website
------------------------------------------------
Language: ${lang === 'ar' ? 'Arabic (Egyptian)' : 'English'}
Name: ${name}
Phone: ${phone}
Service: ${service}
Urgency: ${urgency}
Address/Area: ${address || 'Not specified'}
Preferred Time: ${preferredTime || 'Not specified'}
Notes: ${notes || 'No additional notes'}

Request Date: ${new Date().toLocaleString()}
Source: ${req.headers.get('referer') || 'Direct'}
    `;

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'HomeServe Pro <onboarding@resend.dev>', // Replace with your verified domain in production
        to: ['osamanabilmahmoud98@gmail.com'],
        subject: emailSubject,
        text: emailText,
      }),
    });

    if (!resendResponse.ok) {
      const errorData = await resendResponse.json();
      console.error('Resend API Error:', errorData);
      throw new Error('Resend API failed');
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Booking API Error:', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
