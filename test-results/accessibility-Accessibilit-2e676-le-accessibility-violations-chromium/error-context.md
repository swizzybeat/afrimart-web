# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility.spec.ts >> Accessibility Audit >> cart page should not have automatically detectable accessibility violations
- Location: tests/e2e/accessibility.spec.ts:17:7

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
+         "html": "<h3 class=\"font-bold text-gray-900 dark:text-gray-100\">Afrimart</h3>",
+         "impact": "moderate",
+         "none": Array [],
+         "target": Array [
+           ".space-y-4:nth-child(1) > h3",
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
      - img [ref=e27]
      - heading "Your cart is empty" [level=2] [ref=e33]
      - paragraph [ref=e34]: Looks like you haven't added anything yet. Discover something amazing in the marketplace!
      - link "Browse Products" [ref=e35] [cursor=pointer]:
        - /url: /products
        - button "Browse Products" [ref=e36]
  - contentinfo [ref=e37]:
    - generic [ref=e38]:
      - generic [ref=e39]:
        - heading "Afrimart" [level=3] [ref=e40]
        - paragraph [ref=e41]: Empowering local commerce across Africa through technology and trust.
      - generic [ref=e42]:
        - heading "Marketplace" [level=3] [ref=e43]
        - list [ref=e44]:
          - listitem [ref=e45]:
            - link "Browse Map" [ref=e46] [cursor=pointer]:
              - /url: /map
          - listitem [ref=e47]:
            - link "Categories" [ref=e48] [cursor=pointer]:
              - /url: /categories
          - listitem [ref=e49]:
            - link "Sell on Afrimart" [ref=e50] [cursor=pointer]:
              - /url: /sell
      - generic [ref=e51]:
        - heading "Support" [level=3] [ref=e52]
        - list [ref=e53]:
          - listitem [ref=e54]:
            - link "Help Center" [ref=e55] [cursor=pointer]:
              - /url: "#"
          - listitem [ref=e56]:
            - link "Safety & Escrow" [ref=e57] [cursor=pointer]:
              - /url: "#"
          - listitem [ref=e58]:
            - link "Contact Us" [ref=e59] [cursor=pointer]:
              - /url: "#"
      - generic [ref=e60]:
        - heading "Legal" [level=3] [ref=e61]
        - list [ref=e62]:
          - listitem [ref=e63]:
            - link "Privacy Policy" [ref=e64] [cursor=pointer]:
              - /url: "#"
          - listitem [ref=e65]:
            - link "Terms of Service" [ref=e66] [cursor=pointer]:
              - /url: "#"
    - paragraph [ref=e68]: © 2026 Afrimart Inc. All rights reserved.
  - region "Notifications alt+T":
    - list:
      - listitem [ref=e69]:
        - img [ref=e71]
        - generic [ref=e74]: Failed to load cart
      - listitem [ref=e75]:
        - img [ref=e77]
        - generic [ref=e80]: Network error. Please check your connection.
  - generic [ref=e85] [cursor=pointer]:
    - button "Open Next.js Dev Tools" [ref=e86]:
      - img [ref=e87]
    - generic [ref=e90]:
      - button "Open issues overlay" [ref=e91]:
        - generic [ref=e92]:
          - generic [ref=e93]: "0"
          - generic [ref=e94]: "1"
        - generic [ref=e95]: Issue
      - button "Collapse issues badge" [ref=e96]:
        - img [ref=e97]
  - alert [ref=e99]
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
  14 |     expect(accessibilityScanResults.violations).toEqual([]);
  15 |   });
  16 |
  17 |   test('cart page should not have automatically detectable accessibility violations', async ({ page }) => {
  18 |     await page.goto('/cart');
  19 |     const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
> 20 |     expect(accessibilityScanResults.violations).toEqual([]);
     |                                                 ^ Error: expect(received).toEqual(expected) // deep equality
  21 |   });
  22 | });
  23 |
```