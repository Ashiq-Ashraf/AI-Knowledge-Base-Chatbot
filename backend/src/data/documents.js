const { v4: uuidv4 } = require('uuid');

const sampleDocuments = [
  {
    id: uuidv4(),
    title: 'Return & Refund Policy',
    category: 'Policies',
    content: `Our return policy allows customers to return products within 30 days of purchase for a full refund.
Items must be unused, in original packaging, and accompanied by a receipt or proof of purchase.
Digital products and downloadable software are non-refundable once accessed.
To initiate a return, contact support@company.com or call 1-800-SUPPORT.
Refunds are processed within 5-7 business days after we receive the returned item.
Shipping costs for returns are the customer's responsibility unless the item is defective or we made an error.
Exchanges are accepted within 30 days for items of equal or lesser value.`,
  },
  {
    id: uuidv4(),
    title: 'Shipping & Delivery Information',
    category: 'Shipping',
    content: `Standard shipping takes 5-7 business days. Express shipping (2-3 days) is available for an additional $12.99.
Overnight delivery is available for $24.99 on orders placed before 2 PM EST.
Free standard shipping is offered on all orders over $50.
International shipping is available to over 50 countries. Delivery times vary (7-21 days).
Orders are processed within 1-2 business days. You will receive a tracking number via email once shipped.
P.O. Boxes are supported for standard shipping only.
During peak holiday seasons, allow an extra 2-3 business days for processing.`,
  },
  {
    id: uuidv4(),
    title: 'Account Management & Password Reset',
    category: 'Account',
    content: `To reset your password, click "Forgot Password" on the login page and enter your registered email address.
You will receive a reset link within 5 minutes. Check your spam folder if you don't see it.
The reset link expires after 24 hours for security purposes.
To update your account information (name, address, payment method), log in and navigate to "My Account > Profile".
For email address changes, contact support as this requires identity verification.
Accounts inactive for 24 months may be deactivated. You'll receive email warnings 30 and 7 days before deactivation.
Two-factor authentication (2FA) is available under "Security Settings" for added account protection.`,
  },
  {
    id: uuidv4(),
    title: 'Product Warranty Information',
    category: 'Warranty',
    content: `All hardware products come with a 1-year limited warranty against manufacturing defects.
Premium and Pro-tier products include an extended 2-year warranty at no additional cost.
The warranty covers defects in materials and workmanship under normal use conditions.
Warranty does not cover: physical damage, water damage, unauthorized modifications, or normal wear and tear.
To make a warranty claim, register your product at warranty.company.com within 90 days of purchase.
Provide proof of purchase and a description of the defect when filing a claim.
Warranty service options include repair, replacement, or credit — at our discretion.
Extended warranty plans (up to 5 years) are available for purchase within 1 year of the original purchase.`,
  },
  {
    id: uuidv4(),
    title: 'Payment Methods & Billing',
    category: 'Billing',
    content: `We accept Visa, MasterCard, American Express, Discover, PayPal, Apple Pay, and Google Pay.
For subscription plans, billing occurs on the same day each month (or annually if you chose annual billing).
Invoices are emailed automatically and available in your account dashboard under "Billing History".
Sales tax is calculated based on your shipping address and applicable local tax rates.
For billing disputes or unauthorized charges, contact billing@company.com within 60 days.
We use 256-bit SSL encryption and are PCI-DSS compliant to protect your payment information.
Net-30 payment terms are available for enterprise accounts — contact sales@company.com.
Failed payments will be retried 3 times over 7 days before the subscription is suspended.`,
  },
  {
    id: uuidv4(),
    title: 'Technical Support & Troubleshooting',
    category: 'Support',
    content: `Technical support is available 24/7 via chat and email. Phone support is available Mon-Fri, 9 AM - 6 PM EST.
For urgent issues, use live chat for the fastest response (average wait: under 2 minutes).
Before contacting support, try: restarting the application, clearing browser cache, or checking our status page at status.company.com.
For software issues, ensure you have the latest version installed. Auto-updates can be enabled in Settings > General.
To report a bug, use the in-app feedback button or email bugs@company.com with steps to reproduce.
Remote desktop support sessions are available for complex technical issues upon request.
Our community forum at community.company.com has solutions for over 500 common issues.`,
  },
  {
    id: uuidv4(),
    title: 'Subscription Plans & Pricing',
    category: 'Pricing',
    content: `We offer three subscription tiers:
- Starter: $9.99/month — 1 user, 10GB storage, email support
- Professional: $29.99/month — 5 users, 100GB storage, priority support, API access
- Enterprise: Custom pricing — unlimited users, unlimited storage, dedicated support, SLA guarantee

Annual plans offer a 20% discount compared to monthly billing.
A 14-day free trial is available for all plans — no credit card required.
You can upgrade or downgrade your plan at any time. Changes take effect at the next billing cycle.
Unused days are prorated when upgrading mid-cycle.
Non-profit organizations qualify for a 30% discount — contact sales with your 501(c)(3) documentation.`,
  },
  {
    id: uuidv4(),
    title: 'Data Privacy & Security',
    category: 'Privacy',
    content: `We are committed to protecting your personal data in compliance with GDPR, CCPA, and other applicable regulations.
Your data is stored in SOC 2 Type II certified data centers in the US and EU.
We never sell your personal data to third parties.
Data retention: account data is kept for the duration of your subscription plus 90 days after cancellation.
You can request a copy of your data or deletion of your account by emailing privacy@company.com.
We use anonymized analytics to improve our product. You can opt out in Privacy Settings.
Third-party integrations (e.g., Slack, Salesforce) only receive data you explicitly authorize.
Annual security audits and penetration testing are conducted by independent firms.`,
  },
  {
    id: uuidv4(),
    title: 'Cancellation Policy',
    category: 'Policies',
    content: `You can cancel your subscription at any time from Account Settings > Subscription > Cancel Plan.
Cancellations take effect at the end of the current billing period — you retain access until then.
There are no cancellation fees or long-term contracts for monthly plans.
Annual plan cancellations: unused months are refunded on a pro-rata basis within 30 days.
After cancellation, your data is retained for 90 days in case you wish to reactivate.
To permanently delete your account and all data immediately, select "Delete Account" during cancellation.
Reactivating within 90 days restores your previous plan, data, and settings.`,
  },
  {
    id: uuidv4(),
    title: 'Integrations & API Access',
    category: 'Technical',
    content: `Our REST API is available on Professional and Enterprise plans.
API documentation is available at docs.company.com/api with interactive examples.
Authentication uses OAuth 2.0 and API key methods.
Rate limits: 1,000 requests/hour (Professional), 10,000 requests/hour (Enterprise).
Native integrations are available for: Slack, Microsoft Teams, Salesforce, HubSpot, Zapier, Jira, and GitHub.
Webhooks can be configured for real-time event notifications at Settings > Developer > Webhooks.
SDKs are available for JavaScript, Python, Ruby, Java, and Go.
For custom integrations or enterprise API requirements, contact our developer relations team at devrel@company.com.`,
  },
  {
    id: uuidv4(),
    title: 'Sample Questions & FAQ Guide',
    category: 'FAQ',
    content: `Frequently asked questions customers can use to explore the knowledge base:

POLICIES:
- What is your return policy?
- How do I return a defective item?
- Can I cancel my subscription anytime?
- What happens to my data after I cancel?

SHIPPING:
- How long does standard shipping take?
- Do you offer free shipping?
- Can you ship internationally?
- What is the cost of overnight delivery?

ACCOUNT:
- How do I reset my password?
- How do I change my email address?
- What is two-factor authentication?
- What happens if my account is inactive?

BILLING & PAYMENTS:
- What payment methods do you accept?
- How do I get an invoice?
- What happens if my payment fails?
- Do you offer discounts for non-profits?

SUBSCRIPTION & PRICING:
- What are your subscription plans?
- Is there a free trial available?
- How do I upgrade my plan?
- Do annual plans cost less?

WARRANTY:
- How long is the product warranty?
- What does the warranty cover?
- How do I make a warranty claim?

TECHNICAL SUPPORT:
- How do I contact technical support?
- Where can I report a bug?
- How do I update the software?`,
  },
];

module.exports = { sampleDocuments };
