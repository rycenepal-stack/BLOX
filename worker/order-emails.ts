import type { buildOrder } from '../src/lib/build-order.ts';
import { rs } from '../src/data/shop-data.ts';

type Order = NonNullable<ReturnType<typeof buildOrder>>;
export type EmailEnv = { RESEND_API_KEY?: string; EMAIL_FROM?: string; ORDER_ALERT_EMAIL?: string };

// One email to the customer, one to the shop. A failed email is logged and never affects the saved order.
export async function sendOrderEmails(env: EmailEnv, id: number, order: Order) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) return console.error('Order emails are off: RESEND_API_KEY or EMAIL_FROM is not set');

  const send = async (label: string, to: string, subject: string, text: string, replyTo?: string) => {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: env.EMAIL_FROM, to, subject, text, reply_to: replyTo }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) console.error(`Order #${id}: ${label} email failed`, res.status, await res.text());
    } catch (error) {
      console.error(`Order #${id}: ${label} email failed`, error);
    }
  };

  const lines = [...order.items.map((i) => `${i.qty} x ${i.name} (${i.section}): ${rs(i.price * i.qty)}`), '', `Total: ${rs(order.total)}`].join('\n');
  const accounts = Object.entries(order.accounts).map(([label, value]) => `${label}: ${value}`);

  // Anyone can type any address at checkout, so the customer's email repeats nothing they typed.
  const mails = [send('customer', order.email, `Akuno order #${id} received`,
    `We got your order #${id}.\n\n${lines}\n\nDo not pay yet. We check stock first, then message you with payment details. We never ask for your password.\n\nAkuno`)];
  if (env.ORDER_ALERT_EMAIL) mails.push(send('shop', env.ORDER_ALERT_EMAIL, `New order #${id}: ${rs(order.total)}`,
    [`Name: ${order.name}`, `Contact: ${order.contact}`, `Email: ${order.email}`, ...accounts, '', lines].join('\n'), order.email));
  else console.error('ORDER_ALERT_EMAIL is not set, so the shop gets no order emails');
  await Promise.all(mails);
}
