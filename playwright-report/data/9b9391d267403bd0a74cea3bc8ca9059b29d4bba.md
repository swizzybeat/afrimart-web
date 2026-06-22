# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility.spec.ts >> Accessibility Audit >> products page should not have automatically detectable accessibility violations
- Location: tests/e2e/accessibility.spec.ts:11:7

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 91

- Array []
+ Array [
+   Object {
+     "description": "Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds",
+     "help": "Elements must meet minimum color contrast ratio thresholds",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.11/color-contrast?application=playwright",
+     "id": "color-contrast",
+     "impact": "serious",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#00a63e",
+               "contrastRatio": 3.08,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#fafafa",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.08 (foreground color: #fafafa, background color: #00a63e, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<button data-slot=\"button\" class=\"items-center justify...\">",
+                 "target": Array [
+                   ".text-primary-foreground",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.08 (foreground color: #fafafa, background color: #00a63e, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<button data-slot=\"button\" class=\"items-center justify...\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".text-primary-foreground",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.color",
+       "wcag2aa",
+       "wcag143",
+       "TTv5",
+       "TT13.c",
+       "EN-301-549",
+       "EN-9.1.4.3",
+       "ACT",
+       "RGAAv4",
+       "RGAA-3.2.1",
+     ],
+   },
+   Object {
+     "description": "Ensure the order of headings is semantically correct",
+     "help": "Heading levels should only increase by one",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.11/heading-order?application=playwright",
+     "id": "heading-order",
+     "impact": "moderate",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "heading-order",
+             "impact": "moderate",
+             "message": "Heading order invalid",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Heading order invalid",
+         "html": "<h3 class=\"font-semibold mb-4 flex items-center gap-2\">",
+         "impact": "moderate",
+         "none": Array [],
+         "target": Array [
+           ".mb-4",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.semantics",
+       "best-practice",
+     ],
+   },
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - link "A Afrimart" [ref=e4] [cursor=pointer]:
        - /url: /
        - generic [ref=e6]: A
        - generic [ref=e7]: Afrimart
      - navigation [ref=e8]:
        - link "Near Me" [ref=e9] [cursor=pointer]:
          - /url: /map
          - img [ref=e10]
          - text: Near Me
        - link "Categories" [ref=e13] [cursor=pointer]:
          - /url: /categories
        - link "Become a Seller" [ref=e14] [cursor=pointer]:
          - /url: /sell
      - generic [ref=e15]:
        - link "Cart" [ref=e16] [cursor=pointer]:
          - /url: /cart
          - button "Cart" [ref=e17]:
            - img
            - generic [ref=e18]: Cart
        - generic [ref=e19]:
          - link "Sign In" [ref=e20] [cursor=pointer]:
            - /url: /auth/login
            - button "Sign In" [ref=e21]
          - link "Join" [ref=e22] [cursor=pointer]:
            - /url: /auth/register
            - button "Join" [ref=e23]
  - main [ref=e24]:
    - generic [ref=e25]:
      - generic [ref=e26]:
        - generic [ref=e27]:
          - heading "Marketplace" [level=1] [ref=e28]
          - paragraph [ref=e29]: Discover quality products near you
        - generic [ref=e30]:
          - img [ref=e31]
          - textbox "Search products, brands..." [ref=e34]
      - generic [ref=e35]:
        - complementary [ref=e36]:
          - generic [ref=e37]:
            - heading "Filters" [level=3] [ref=e38]:
              - img [ref=e39]
              - text: Filters
            - generic [ref=e42]:
              - paragraph [ref=e43]: Availability
              - generic [ref=e44]:
                - checkbox "Same-day Delivery" [ref=e45]
                - text: Same-day Delivery
        - generic [ref=e47]:
          - paragraph [ref=e48]: No products found for ""
          - button "Clear search" [ref=e49]
  - contentinfo [ref=e50]:
    - generic [ref=e51]:
      - generic [ref=e52]:
        - heading "Afrimart" [level=3] [ref=e53]
        - paragraph [ref=e54]: Empowering local commerce across Africa through technology and trust.
      - generic [ref=e55]:
        - heading "Marketplace" [level=3] [ref=e56]
        - list [ref=e57]:
          - listitem [ref=e58]:
            - link "Browse Map" [ref=e59] [cursor=pointer]:
              - /url: /map
          - listitem [ref=e60]:
            - link "Categories" [ref=e61] [cursor=pointer]:
              - /url: /categories
          - listitem [ref=e62]:
            - link "Sell on Afrimart" [ref=e63] [cursor=pointer]:
              - /url: /sell
      - generic [ref=e64]:
        - heading "Support" [level=3] [ref=e65]
        - list [ref=e66]:
          - listitem [ref=e67]:
            - link "Help Center" [ref=e68] [cursor=pointer]:
              - /url: "#"
          - listitem [ref=e69]:
            - link "Safety & Escrow" [ref=e70] [cursor=pointer]:
              - /url: "#"
          - listitem [ref=e71]:
            - link "Contact Us" [ref=e72] [cursor=pointer]:
              - /url: "#"
      - generic [ref=e73]:
        - heading "Legal" [level=3] [ref=e74]
        - list [ref=e75]:
          - listitem [ref=e76]:
            - link "Privacy Policy" [ref=e77] [cursor=pointer]:
              - /url: "#"
          - listitem [ref=e78]:
            - link "Terms of Service" [ref=e79] [cursor=pointer]:
              - /url: "#"
    - paragraph [ref=e81]: © 2026 Afrimart Inc. All rights reserved.
  - region "Notifications alt+T":
    - list:
      - listitem [ref=e82]:
        - img [ref=e84]
        - generic [ref=e87]: Failed to load products
      - listitem [ref=e88]:
        - img [ref=e90]
        - generic [ref=e93]: Network error. Please check your connection.
  - generic [ref=e98] [cursor=pointer]:
    - button "Open Next.js Dev Tools" [ref=e99]:
      - img [ref=e100]
    - generic [ref=e103]:
      - button "Open issues overlay" [ref=e104]:
        - generic [ref=e105]:
          - generic [ref=e106]: "0"
          - generic [ref=e107]: "1"
        - generic [ref=e108]: Issue
      - button "Collapse issues badge" [ref=e109]:
        - img [ref=e110]
  - alert [ref=e112]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import AxeBuilder from '@axe-core/playwright';
  3  |
  4  | test.describe('Accessibility Audit', () => {
  5  |   test('homepage should not have automatically detectable accessibility violations', async ({ page }) => {
  6  |     await page.goto('/');
  7  |     const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
  8  |     expect(accessibilityScanResults.violations).toEqual([]);
  9  |   });
  10 |
  11 |   test('products page should not have automatically detectable accessibility violations', async ({ page }) => {
  12 |     await page.goto('/products');
  13 |     const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
> 14 |     expect(accessibilityScanResults.violations).toEqual([]);
     |                                                 ^ Error: expect(received).toEqual(expected) // deep equality
  15 |   });
  16 |
  17 |   test('cart page should not have automatically detectable accessibility violations', async ({ page }) => {
  18 |     await page.goto('/cart');
  19 |     const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
  20 |     expect(accessibilityScanResults.violations).toEqual([]);
  21 |   });
  22 | });
  23 |
```