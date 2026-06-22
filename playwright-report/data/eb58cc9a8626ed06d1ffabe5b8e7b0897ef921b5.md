# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: basic.spec.ts >> navigation to products works
- Location: tests/e2e/basic.spec.ts:11:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Products' })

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
  - region "Notifications alt+T"
  - generic [ref=e233] [cursor=pointer]:
    - button "Open Next.js Dev Tools" [ref=e234]:
      - img [ref=e235]
    - generic [ref=e238]:
      - button "Open issues overlay" [ref=e239]:
        - generic [ref=e240]:
          - generic [ref=e241]: "0"
          - generic [ref=e242]: "1"
        - generic [ref=e243]: Issue
      - button "Collapse issues badge" [ref=e244]:
        - img [ref=e245]
  - alert [ref=e247]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  |
  3  | test('homepage has correct title and links', async ({ page }) => {
  4  |   await page.goto('/');
  5  |   await expect(page).toHaveTitle(/Afrimart/);
  6  |
  7  |   const exploreButton = page.getByRole('link', { name: /Explore Map/i });
  8  |   await expect(exploreButton).toBeVisible();
  9  | });
  10 |
  11 | test('navigation to products works', async ({ page }) => {
  12 |   await page.goto('/');
> 13 |   await page.getByRole('link', { name: 'Products' }).click();
     |                                                      ^ Error: locator.click: Test timeout of 30000ms exceeded.
  14 |   await expect(page).toHaveURL(/\/products/);
  15 |   await expect(page.locator('h1').getByText('Marketplace')).toBeVisible();
  16 | });
  17 |
```