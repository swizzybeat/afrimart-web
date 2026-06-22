# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility.spec.ts >> Accessibility Audit >> homepage should not have automatically detectable accessibility violations
- Location: tests/e2e/accessibility.spec.ts:5:7

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -   1
+ Received  + 325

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
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#00a63e",
+               "contrastRatio": 3.21,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#ffffff",
+               "fontSize": "12.0pt (16px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.21 (foreground color: #ffffff, background color: #00a63e, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<button data-slot=\"button\" class=\"inline-flex items-ce...\">",
+                 "target": Array [
+                   ".shadow-lg",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.21 (foreground color: #ffffff, background color: #00a63e, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<button data-slot=\"button\" class=\"inline-flex items-ce...\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".shadow-lg",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#fcfdfd",
+               "contrastRatio": 2.55,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#99a1af",
+               "fontSize": "9.0pt (12px)",
+               "fontWeight": "bold",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 2.55 (foreground color: #99a1af, background color: #fcfdfd, font size: 9.0pt (12px), font weight: bold). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"grid grid-cols-2 lg:grid-cols-4 gap-8 mt-12 p-8 bg-gray-50/50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-800\">",
+                 "target": Array [
+                   ".lg\\:grid-cols-4",
+                 ],
+               },
+               Object {
+                 "html": "<section class=\"w-full py-24 bg-white dark:bg-gray-950\">",
+                 "target": Array [
+                   ".py-24.dark\\:bg-gray-950",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 2.55 (foreground color: #99a1af, background color: #fcfdfd, font size: 9.0pt (12px), font weight: bold). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"text-xs font-bold text-gray-400 uppercase tracking-widest\">Local Vendors</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".gap-1.flex-col.flex:nth-child(1) > .text-gray-400.text-xs.uppercase",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#fcfdfd",
+               "contrastRatio": 2.55,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#99a1af",
+               "fontSize": "9.0pt (12px)",
+               "fontWeight": "bold",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 2.55 (foreground color: #99a1af, background color: #fcfdfd, font size: 9.0pt (12px), font weight: bold). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"grid grid-cols-2 lg:grid-cols-4 gap-8 mt-12 p-8 bg-gray-50/50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-800\">",
+                 "target": Array [
+                   ".lg\\:grid-cols-4",
+                 ],
+               },
+               Object {
+                 "html": "<section class=\"w-full py-24 bg-white dark:bg-gray-950\">",
+                 "target": Array [
+                   ".py-24.dark\\:bg-gray-950",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 2.55 (foreground color: #99a1af, background color: #fcfdfd, font size: 9.0pt (12px), font weight: bold). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"text-xs font-bold text-gray-400 uppercase tracking-widest\">Avg. Delivery</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".gap-1.flex-col.flex:nth-child(2) > .text-gray-400.text-xs.uppercase",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#fcfdfd",
+               "contrastRatio": 2.55,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#99a1af",
+               "fontSize": "9.0pt (12px)",
+               "fontWeight": "bold",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 2.55 (foreground color: #99a1af, background color: #fcfdfd, font size: 9.0pt (12px), font weight: bold). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"grid grid-cols-2 lg:grid-cols-4 gap-8 mt-12 p-8 bg-gray-50/50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-800\">",
+                 "target": Array [
+                   ".lg\\:grid-cols-4",
+                 ],
+               },
+               Object {
+                 "html": "<section class=\"w-full py-24 bg-white dark:bg-gray-950\">",
+                 "target": Array [
+                   ".py-24.dark\\:bg-gray-950",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 2.55 (foreground color: #99a1af, background color: #fcfdfd, font size: 9.0pt (12px), font weight: bold). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"text-xs font-bold text-gray-400 uppercase tracking-widest\">Escrow Safe</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".gap-1.flex-col.flex:nth-child(3) > .text-gray-400.text-xs.uppercase",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#fcfdfd",
+               "contrastRatio": 2.55,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#99a1af",
+               "fontSize": "9.0pt (12px)",
+               "fontWeight": "bold",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 2.55 (foreground color: #99a1af, background color: #fcfdfd, font size: 9.0pt (12px), font weight: bold). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<div class=\"grid grid-cols-2 lg:grid-cols-4 gap-8 mt-12 p-8 bg-gray-50/50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-800\">",
+                 "target": Array [
+                   ".lg\\:grid-cols-4",
+                 ],
+               },
+               Object {
+                 "html": "<section class=\"w-full py-24 bg-white dark:bg-gray-950\">",
+                 "target": Array [
+                   ".py-24.dark\\:bg-gray-950",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 2.55 (foreground color: #99a1af, background color: #fcfdfd, font size: 9.0pt (12px), font weight: bold). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"text-xs font-bold text-gray-400 uppercase tracking-widest\">Live Support</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".gap-1.flex-col.flex:nth-child(4) > .text-gray-400.text-xs.uppercase",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f9fafb",
+               "contrastRatio": 3.08,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#00a63e",
+               "fontSize": "12.0pt (16px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.08 (foreground color: #00a63e, background color: #f9fafb, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<section class=\"w-full py-20 bg-gray-50 dark:bg-gray-900\">",
+                 "target": Array [
+                   ".py-20.dark\\:bg-gray-900",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.08 (foreground color: #00a63e, background color: #f9fafb, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a class=\"text-green-600 font-semibold hover:text-green-700 flex items-center group\" href=\"/categories\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".hover\\:text-green-700",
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
+         "html": "<h3 class=\"text-xl font-bold\">Escrow Protection</h3>",
+         "impact": "moderate",
+         "none": Array [],
+         "target": Array [
+           ".space-y-3.hover\\:bg-green-50.dark\\:hover\\:bg-green-900\\/10:nth-child(1) > .text-xl",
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
      - generic [ref=e31]:
        - generic [ref=e32]:
          - generic [ref=e33]: 🌍 Africa's Premier Hyperlocal Marketplace
          - heading "Commerce Reimagined." [level=1] [ref=e34]:
            - text: Commerce
            - text: Reimagined.
          - paragraph [ref=e35]: Discover vendors in your neighborhood. Buy securely with escrow. Get it delivered in minutes, not days.
        - generic [ref=e36]:
          - link "Explore Map" [ref=e37] [cursor=pointer]:
            - /url: /map
            - button "Explore Map" [ref=e38]:
              - img
              - text: Explore Map
          - button "Start Selling" [ref=e39]
        - paragraph [ref=e40]: Try "Jollof Rice in Ikeja" or "Laptops in Yaba"
      - generic [ref=e70]:
        - generic [ref=e71]:
          - img [ref=e73]
          - heading "Escrow Protection" [level=3] [ref=e76]
          - paragraph [ref=e77]: Funds are held safely until you confirm satisfaction with your delivery.
        - generic [ref=e78]:
          - img [ref=e80]
          - heading "Hyperlocal Speed" [level=3] [ref=e82]
          - paragraph [ref=e83]: Connect with vendors minutes away. Same-hour delivery is now reality.
        - generic [ref=e84]:
          - img [ref=e86]
          - heading "Smart Logistics" [level=3] [ref=e91]
          - paragraph [ref=e92]: Integrated delivery partners to handle pickup and drop-off seamlessly.
      - generic [ref=e94]:
        - generic [ref=e95]:
          - generic [ref=e96]:
            - generic [ref=e97]: Interactive Discovery
            - heading "BROWSE YOUR NEIGHBORHOOD" [level=2] [ref=e98]
            - paragraph [ref=e99]: Find the freshest products and most reliable services just around the corner. Precise location tracking ensures you see exactly what's available now.
          - link "View Fullscreen Map" [ref=e100] [cursor=pointer]:
            - /url: /map
            - button "View Fullscreen Map" [ref=e101]:
              - text: View Fullscreen Map
              - img
        - generic [ref=e103]:
          - generic [ref=e104]:
            - generic [ref=e105]:
              - generic [ref=e106]:
                - heading "NEARBY VENDORS" [level=1] [ref=e107]:
                  - img [ref=e108]
                  - text: NEARBY VENDORS
                - paragraph [ref=e111]: Afrimart Hyper-Local Discovery
              - generic [ref=e112]:
                - generic [ref=e113]:
                  - img [ref=e114]
                  - textbox "Vendor or category..." [ref=e117]
                - generic [ref=e118]:
                  - generic [ref=e119]:
                    - generic [ref=e120]: Search Radius
                    - generic [ref=e121]: 10 km
                  - slider [ref=e122] [cursor=pointer]: "10"
            - generic [ref=e123]:
              - paragraph [ref=e124]: Top Local Results (0)
              - generic [ref=e125]:
                - img [ref=e127]
                - paragraph [ref=e130]: No vendors found
                - paragraph [ref=e131]: Try expanding your radius or search term
          - generic [ref=e133]:
            - generic:
              - generic [ref=e134]:
                - button "Zoom in" [ref=e135] [cursor=pointer]: +
                - button "Zoom out" [ref=e136] [cursor=pointer]: −
              - generic [ref=e137]:
                - link "Leaflet" [ref=e138] [cursor=pointer]:
                  - /url: https://leafletjs.com
                  - img [ref=e139]
                  - text: Leaflet
                - text: "| ©"
                - link "OpenStreetMap" [ref=e143] [cursor=pointer]:
                  - /url: https://www.openstreetmap.org/copyright
                - text: contributors
        - generic [ref=e144]:
          - generic [ref=e145]:
            - generic [ref=e146]: 500+
            - generic [ref=e147]: Local Vendors
          - generic [ref=e148]:
            - generic [ref=e149]: 15 min
            - generic [ref=e150]: Avg. Delivery
          - generic [ref=e151]:
            - generic [ref=e152]: 100%
            - generic [ref=e153]: Escrow Safe
          - generic [ref=e154]:
            - generic [ref=e155]: 24/7
            - generic [ref=e156]: Live Support
      - generic [ref=e158]:
        - generic [ref=e159]:
          - generic [ref=e160]:
            - heading "Shop by Category" [level=2] [ref=e161]
            - paragraph [ref=e162]: Curated collections just for you.
          - link "View all categories" [ref=e163] [cursor=pointer]:
            - /url: /categories
            - text: View all categories
            - img [ref=e164]
        - generic [ref=e166]:
          - generic [ref=e168] [cursor=pointer]:
            - generic [ref=e169]: 🥦
            - heading "Fresh Food" [level=3] [ref=e170]
          - generic [ref=e172] [cursor=pointer]:
            - generic [ref=e173]: 📱
            - heading "Electronics" [level=3] [ref=e174]
          - generic [ref=e176] [cursor=pointer]:
            - generic [ref=e177]: 👗
            - heading "Fashion" [level=3] [ref=e178]
          - generic [ref=e180] [cursor=pointer]:
            - generic [ref=e181]: 🛋️
            - heading "Home & Office" [level=3] [ref=e182]
          - generic [ref=e184] [cursor=pointer]:
            - generic [ref=e185]: 💊
            - heading "Health" [level=3] [ref=e186]
          - generic [ref=e188] [cursor=pointer]:
            - generic [ref=e189]: 🔧
            - heading "Services" [level=3] [ref=e190]
      - generic [ref=e193]:
        - heading "Ready to transform how you buy & sell?" [level=2] [ref=e194]
        - paragraph [ref=e195]: Join thousands of vendors and shoppers in the fastest growing hyperlocal marketplace.
        - button "Get Started Now" [ref=e196]
  - contentinfo [ref=e197]:
    - generic [ref=e198]:
      - generic [ref=e199]:
        - heading "Afrimart" [level=3] [ref=e200]
        - paragraph [ref=e201]: Empowering local commerce across Africa through technology and trust.
      - generic [ref=e202]:
        - heading "Marketplace" [level=3] [ref=e203]
        - list [ref=e204]:
          - listitem [ref=e205]:
            - link "Browse Map" [ref=e206] [cursor=pointer]:
              - /url: /map
          - listitem [ref=e207]:
            - link "Categories" [ref=e208] [cursor=pointer]:
              - /url: /categories
          - listitem [ref=e209]:
            - link "Sell on Afrimart" [ref=e210] [cursor=pointer]:
              - /url: /sell
      - generic [ref=e211]:
        - heading "Support" [level=3] [ref=e212]
        - list [ref=e213]:
          - listitem [ref=e214]:
            - link "Help Center" [ref=e215] [cursor=pointer]:
              - /url: "#"
          - listitem [ref=e216]:
            - link "Safety & Escrow" [ref=e217] [cursor=pointer]:
              - /url: "#"
          - listitem [ref=e218]:
            - link "Contact Us" [ref=e219] [cursor=pointer]:
              - /url: "#"
      - generic [ref=e220]:
        - heading "Legal" [level=3] [ref=e221]
        - list [ref=e222]:
          - listitem [ref=e223]:
            - link "Privacy Policy" [ref=e224] [cursor=pointer]:
              - /url: "#"
          - listitem [ref=e225]:
            - link "Terms of Service" [ref=e226] [cursor=pointer]:
              - /url: "#"
    - paragraph [ref=e228]: © 2026 Afrimart Inc. All rights reserved.
  - region "Notifications alt+T":
    - list:
      - listitem [ref=e229]:
        - img [ref=e231]
        - generic [ref=e234]: Network error. Please check your connection.
      - listitem [ref=e235]:
        - img [ref=e237]
        - generic [ref=e240]: Network error. Please check your connection.
  - generic [ref=e245] [cursor=pointer]:
    - button "Open Next.js Dev Tools" [ref=e246]:
      - img [ref=e247]
    - generic [ref=e250]:
      - button "Open issues overlay" [ref=e251]:
        - generic [ref=e252]:
          - generic [ref=e253]: "0"
          - generic [ref=e254]: "1"
        - generic [ref=e255]: Issue
      - button "Collapse issues badge" [ref=e256]:
        - img [ref=e257]
  - alert [ref=e259]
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
> 8  |     expect(accessibilityScanResults.violations).toEqual([]);
     |                                                 ^ Error: expect(received).toEqual(expected) // deep equality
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
  20 |     expect(accessibilityScanResults.violations).toEqual([]);
  21 |   });
  22 | });
  23 |
```