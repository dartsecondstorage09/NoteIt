# Build the Manual Entry Form

**File:** `client/src/components/manualEntryForm.tsx`

**Goal:** a pop-up form that lets you type in a receipt by hand. When it's submitted, the receipt appears in your list straight away.

`receiptList.tsx` already uses this file like this, so your file has to fit it:

- `import ManualEntryForm, { type NewReceipt } from './manualEntryForm';`
- `<ManualEntryForm open={isEntryOpen} onClose={...} onSubmit={addReceipt} />`

**Heads-up:** after you empty the file, the app won't load until you've finished Part 1, because `receiptList.tsx` can't find what it imports. That's expected.

**Helpers you can import (they already exist):**

- `CATEGORY_LABELS` from `../utils/categories`
- `PAYMENT_LABELS` from `../utils/paymentMethods`
- `parseDollarsToCents` from `../utils/money`
- `todayIso` from `../utils/dates`
- the `Receipt` type from `../types/receipt`

When you want feedback, ask me to **check your progress**, and I'll go through these one by one.

---

## Part 1: The shape of the component

1. You should have a function component named `ManualEntryForm`, and it should be the file's **default export**.
2. You should export a **type** named `NewReceipt` that is a `Receipt` **without** its `id` property.
3. `ManualEntryForm` should accept three props: `open` (a boolean), `onClose` (a function that takes nothing), and `onSubmit` (a function that takes one `NewReceipt`).
4. The props should be described by a type, so a typo in a prop name is a TypeScript error.

## Part 2: The pop-up

5. The component should return a `dialog` element as its outermost element.
6. The `dialog` should have the class `app-dialog`.
7. Inside the `dialog`, there should be a `form` element with the class `app-dialog__body`.
8. The first element inside the `form` should be an `h2` with the text `Add a receipt`, the id `manual-entry-title`, and the class `app-dialog__title`.
9. The `dialog` should be labelled by that `h2` for screen readers, using its id.

## Part 3: The fields

Each field below should be wrapped in a `div` with the class `form-field`. Each one needs a `label` linked to its input through the input's `id`. Every input and select should have the class `form-input`.

10. There should be a text input with the id `entry-merchant` and the label `Store`. Its placeholder should be `e.g. Corner Market`.
11. There should be a date input with the id `entry-date` and the label `Date`.
12. There should be an input with the id `entry-amount` and the label `Amount`, with the placeholder `0.00`. On a phone it should bring up a **number keypad that includes a decimal point**.
13. There should be a `select` with the id `entry-category` and the label `Category`. Its options should be **built from `CATEGORY_LABELS`**, not typed out by hand: each option's value is the key, and its visible text is the label.
14. There should be a `select` with the id `entry-payment` and the label `Paid with`, with its options built from `PAYMENT_LABELS` in the same way.
15. Date and Amount should sit side by side inside a `div` with the class `form-row`. Category and Paid with should sit side by side inside a second `form-row`.
16. There should be a checkbox inside a `label` with the class `form-check`. The label's text should be `Details checked against the receipt`.
17. The Store input should not show the browser's autofill suggestions.

## Part 4: The buttons

18. At the bottom of the form there should be a `div` with the class `app-dialog__actions`, containing two buttons.
19. The first button should read `Cancel`, have the classes `button button--ghost`, and **must not submit the form**.
20. The second button should read `Add receipt`, have the classes `button button--primary`, and **should submit the form**.

## Part 5: Remembering what's typed

21. The form should keep everything the user has typed in **one state object**, with one property for each field: `merchant`, `purchaseDate`, `amount`, `category`, `paymentMethod`, `confirmed`.
22. The amount should be stored as **text** while the user types, not as a number.
23. When the form starts, the fields should be: Store empty, Date **today**, Amount empty, Category `other`, Paid with `card`, and the checkbox **ticked**.
24. The starting values should come from **one function** that you can reuse whenever you need a fresh, empty form.
25. Every input should be **controlled**: it shows the value from state, and typing in it updates that state.
26. Updating one field must not wipe out the other fields.

## Part 6: Opening and closing

27. When `open` becomes `true`, the dialog should open as a **modal**, with the dimmed background and Esc to close.
28. When the dialog opens, the cursor should go straight into the **Store** input.
29. When `open` becomes `false`, the dialog should close.
30. Tapping **Cancel** should close the form.
31. Tapping the dimmed area outside the box should close the form, but tapping anywhere *inside* the box should not.
32. Closing by Esc or the phone's back gesture should go through the same closing steps as Cancel.
33. Whichever way the form closes, it should **reset to its starting values**, so it opens empty next time.

## Part 7: Checking the details

34. Submitting the form must **not reload the page**.
35. The browser's own pop-up validation messages should be turned off. Your form shows its own messages instead.
36. You should keep an error message in state. It starts empty.
37. If Store is empty **or only spaces**, submitting should show `Enter the store name.` and stop.
38. If Date is empty, submitting should show `Pick the purchase date.` and stop.
39. If Amount can't be turned into cents, or is zero or less, submitting should show `Enter an amount like 12.50.` and stop.
40. The checks should run in the order of stories 37 to 39, and only **one** message shows at a time.
41. The error should appear in a `p` with the class `form-error`, placed just above the buttons. It should only be in the page while there's an error.
42. Screen readers should announce the error as soon as it appears.
43. As soon as the user changes **any** field, the error message should disappear.

## Part 8: Sending the receipt

44. When every check passes, the form should call `onSubmit` **once** with a `NewReceipt`.
45. The `merchant` you send should have spaces trimmed off both ends.
46. The amount you send should be called `totalCents` and be a **whole number of cents**, for example `12.5` becomes `1250`.
47. `category`, `paymentMethod`, `purchaseDate` and `confirmed` should be sent exactly as chosen.
48. The receipt you send must **not** include an `id`. The list picks that.
49. After sending, the form should close and reset, the same as story 33.

---

## Done? Check it in the app

- [ ] **Manual** opens the form, and the cursor is in Store.
- [ ] Submitting with everything empty shows `Enter the store name.`
- [ ] `Test Bakery`, `12.5`, Groceries, Cash adds a card showing **$12.50**, "Groceries" and **Cash**.
- [ ] The year total goes up by $12.50.
- [ ] Unticking the checkbox gives the new card an **Unconfirmed** badge.
- [ ] After adding, opening the form again shows empty fields.
- [ ] Cancel, tapping outside, and Esc all close the form without adding anything.
