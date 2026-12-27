# Interactive Pricing Estimate

Status: deprecated (Pricing page removed; agency returned to custom-quote scoping)

BetterConnect publishes transparent starting prices through an interactive Pricing page where a visitor picks a kind of project, switches on **Add-ons**, and sees a live **Estimate** in rupees, instead of hiding every price behind "request a custom quote". Prices live in `src/data/pricing.ts` so they can be changed without touching the page. The final quote is still confirmed with the **Client** after a discovery call, and the page hands the chosen configuration to the contact form.

## Considered Options

- **Interactive Estimate with published starting prices**: Builds trust with small-business Clients who do not want to book a call just to learn whether they can afford a project, and filters out mismatched leads early.
- **Custom quotes only (the original approach)**: Keeps pricing flexible and avoids anchoring, at the cost of losing Clients who leave without ever asking.

## Consequences

- The earlier glossary rule against fixed pricing tiers no longer applies to the website; `Package` and `pricing tier` remain terms to avoid, because prices are Estimates rather than fixed packages.
- Every price on the page is indicative. Copy must keep saying the final quote is confirmed after discovery.
