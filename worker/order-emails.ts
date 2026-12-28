import type { buildOrder } from '../src/lib/build-order.ts';
import { rs } from '../src/data/shop-data.ts';

type Order = NonNullable<ReturnType<typeof buildOrder>>;
export type EmailEnv = { RESEND_API_KEY?: string; EMAIL_FROM?: string; ORDER_ALERT_EMAIL?: string };

// One email to the customer, one to the shop. A failed email never affects the saved order.
// Returns one line per email for the activity log.
export async function sendOrderEmails(env: EmailEnv, id: number, order: Order, screenshot: string, short: string[]): Promise<string[]> {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) {
    console.error('Order emails are off: RESEND_API_KEY or EMAIL_FROM is not set');
    return [`Order #${id}: no emails sent, they are not set up`];
  }

  const send = async (label: string, to: string, subject: string, text: string, extra = {}) => {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: env.EMAIL_FROM, to, subject, text, ...extra }),
        signal: AbortSignal.timeout(10_000),
      });
      if (res.ok) {
        console.log({ event: 'email_sent', order: id, to: label });
        return `Order #${id}: ${label} email sent`;
      }
      console.error({ event: 'email_failed', order: id, to: label, status: res.status, reason: await res.text() });
    } catch (error) {
      console.error({ event: 'email_failed', order: id, to: label, reason: String(error) });
    }
    return `Order #${id}: ${label} email FAILED`;
  };

  const lines = [...order.items.map((i) => `${i.qty} x ${i.name} (${i.section}): ${rs(i.price * i.qty)}`), '', `Total: ${rs(order.total)}`].join('\n');
  const accounts = Object.entries(order.accounts).map(([label, value]) => `${label}: ${value}`);

  // Anyone can type any address at checkout, so the customer's email repeats nothing they typed.
  const mails = [send('customer', order.email, `Akuno order #${id} received`,
    `We got your order #${id}.\n\n${lines}\n\nWe check your payment screenshot, then do your top-up and message you. We never ask for your password.\n\nAkuno`)];
  if (env.ORDER_ALERT_EMAIL) mails.push(send('shop', env.ORDER_ALERT_EMAIL, `New order #${id}: ${rs(order.total)}`,
    [...(short.length ? [`NOT ENOUGH STOCK: ${short.join('; ')}. Restock or refund this customer.`, ''] : []), `Name: ${order.name}`, `Contact: ${order.contact}`, `Email: ${order.email}`, ...accounts, '', lines, '', 'The payment screenshot is attached. Check it against eSewa before the top-up.'].join('\n'),
    { reply_to: order.email, attachments: [{ filename: `payment-${id}.jpg`, content: screenshot }] }));
  else console.error('ORDER_ALERT_EMAIL is not set, so the shop gets no order emails');
  return Promise.all(mails);
}
