import Razorpay from 'razorpay';

const getRazorpayInstance = (): Razorpay => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new Error('Razorpay credentials are not configured.');
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
};

export async function POST(req: Request): Promise<Response> {
  try {
    const body: { amount?: number; quantity?: number; customerName?: string; email?: string } = await req.json();

    const { amount, quantity, customerName, email } = body;

    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return Response.json({ error: 'Invalid amount.' }, { status: 400 });
    }

    const razorpay = getRazorpayInstance();

    const orderOptions = {
      amount: Math.round(amount * 100), // paise
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
      notes: {
        customerName: customerName ?? '',
        email: email ?? '',
        quantity: String(quantity ?? 1),
        product: 'AC Remote Control',
      },
    };

    const order = await razorpay.orders.create(orderOptions);

    return Response.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal server error.';
    console.error('[Payment API Error]', message);
    return Response.json({ error: message }, { status: 500 });
  }
}
