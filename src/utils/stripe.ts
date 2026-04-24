export const STRIPE_LINKS = {
  digital: 'https://buy.stripe.com/eVq6oH8d3cm81bM5u0cZa00',
  bundle: 'https://buy.stripe.com/aFa9ATctj85SbQq1dKcZa01',
} as const;

export function openPaymentLink(type: 'digital' | 'bundle'): void {
  window.location.href = STRIPE_LINKS[type];
}
