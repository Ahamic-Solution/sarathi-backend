export default () => ({
  stripe: {
    secret_key: process.env.STRIPE_SECRET_KEY,
    payment_success_url: process.env.PAYMENT_SUCCESS_URL,
    payment_cancel_url: process.env.PAYMENT_CANCEL_URL,
    webhook_secret: process.env.STRIPE_WEBHOOK_SECRET,
  },
});
