# Build the Bottom Nav

**Files:** `client/src/components/BottomNav.tsx` (Parts 1–5) and `client/src/index.css` (Part 6)

**Goal:** a floating bar at the bottom of the screen with three actions: **Export** on the left, a raised **+** camera button in the middle, and **Manual** on the right.

`receiptList.tsx` already uses this file like this, so your file has to fit it:

- `import BottomNav from './BottomNav';`
- `<BottomNav onExport={exportYear} onManualEntry={() => setIsEntryOpen(true)} />`

**Heads-up:** after you empty `BottomNav.tsx`, the app won't load until you've finished Part 1. That's expected.

**Helpers you can import (they already exist):**

- `ExportIcon` and `PencilIcon` from `./icons`
- `ReceiptScanner` (default export) from `./receiptScanner`: the middle **+** button. It brings its own button, file input and photo pop-up, so you only place it; you don't rebuild it.

**Useful facts about those helpers:**

- Every icon is a 24×24 outline drawing that uses the **text colour** (`currentColor`), so changing a button's `color` changes its icon too.
- The icons are already hidden from screen readers (`aria-hidden`), so the words next to them are what get read out.
- `ReceiptScanner`'s button has the classes `bottom-nav__item bottom-nav__item--create`, and its **+** sits inside a `span` with the class `bottom-nav__create-circle`. Part 6 styles those.

When you want feedback, ask me to **check my BottomNav progress**, and I'll go through these one by one.

---

## Part 1: The shape of the component

1. You should have a function component named `BottomNav`, and it should be the file's **default export**.
2. `BottomNav` should accept two props: `onExport` and `onManualEntry`, each a function that takes nothing and returns nothing.
3. The props should be described by a type, so a typo in a prop name is a TypeScript error.

## Part 2: The bar

4. The component should return a `nav` element as its outermost element.
5. The `nav` should have the class `bottom-nav`.
6. The `nav` should have the accessible name `Receipt actions`, so a screen reader can tell it apart from other navigation on the page.
7. Inside the `nav` there should be exactly three things, in this order: the Export button, the `ReceiptScanner`, the Manual button.

## Part 3: The Export button

8. Export should be a `button` with the class `bottom-nav__item`.
9. It should **never submit a form**, even if the nav were ever placed inside one.
10. Inside it, the `ExportIcon` should come first, then a `span` with the text `Export`.
11. Tapping it should call `onExport`.

## Part 4: The Create button

12. The middle item should be `<ReceiptScanner />`, with no props.
13. You should **not** wrap it in another button or add a second `+` icon. It already is the button.

## Part 5: The Manual button

14. Manual should be a `button` with the class `bottom-nav__item`, and it should never submit a form.
15. Inside it, the `PencilIcon` should come first, then a `span` with the text `Manual`.
16. Tapping it should call `onManualEntry`.
17. It should tell screen readers that it **opens a pop-up dialog**.
18. Neither button needs an `aria-label`: its visible text is already its name.

## Part 6: The styles (in `index.css`)

Right now `index.css` has **no** `.bottom-nav` rules, which is why the bar looks like plain buttons. Add a new section for it.

**The bar**

19. The bar should **float**: it stays in the same spot on screen while the list scrolls underneath.
20. It should sit `1rem` above the bottom edge, **plus** the phone's home-bar area on phones that have one.
21. It should be **centred horizontally** no matter how wide it is (you don't know its width in advance).
22. It should appear **above** the receipt cards, not behind them.
23. It should be a dark pill: background `#1b1f2c`, fully rounded ends, padding `0.5rem 0.75rem`, and a soft shadow underneath.
24. Its three items should sit in a row with a `0.5rem` gap, lined up along their **bottom** edges (this is what lets the middle circle stick up above the bar).

**Each item (`.bottom-nav__item`)**

25. The icon should sit **above** its label, both centred.
26. Each item should be at least `4.5rem` wide, with a small gap between icon and label.
27. Items should have no border and no background, and should use the page's font (buttons don't by default).
28. The label should be small (`0.75rem`) and use the muted on-dark colour variable from `:root`.
29. The pointer should turn into a hand over an item.
30. Icons inside items should be `1.4rem` square.
31. On hover, **and** when reached with the keyboard's Tab key, an item should turn white with a faint white background. (Mouse clicks shouldn't leave that keyboard highlight behind.)

**The raised + circle**

32. `.bottom-nav__create-circle` should be a `3.5rem` white circle with the **+** centred in it, in the dark text colour.
33. It should be raised so that **half of it sticks up** above the bar. Hint: a negative margin, half the circle's height.
34. It should have a ring around it in the **same colour as the bar**, so it looks cut out of the bar, plus a soft shadow. Hint: `box-shadow` can draw more than one shadow.
35. The **+** icon inside it should be `1.6rem`.
36. The Create item should **not** get the faint hover background from story 31. Instead, the circle should grow slightly (`scale(1.05)`) on hover, smoothly rather than in a jump.

**Not covering the list**

37. Because the bar floats over the page, the last receipt card could end up hidden behind it. Add a `--nav-clearance` variable (`8rem`) to `:root`.
38. On phones, the sheet (`.receipt-list-container`) should use `--nav-clearance` as its **bottom padding**, so you can always scroll the last card clear of the bar.
39. On screens 768px and wider, the sheet is a floating panel, so use `--nav-clearance` as its **bottom margin** instead.

---

## Done? Check it in the app

- [ ] The bar floats at the bottom centre and stays put while you scroll.
- [ ] Order is Export, **+**, Manual. The **+** circle sticks up above the bar.
- [ ] **Export** downloads `receipts-2026.csv`.
- [ ] **+** opens the camera (phone) or file picker (computer).
- [ ] **Manual** opens your entry form.
- [ ] Pressing Tab moves through the three buttons, and each one shows a highlight.
- [ ] On a phone, you can scroll the last receipt card fully above the bar.
- [ ] At desktop width, the bar is still centred and the sheet doesn't run underneath it.
