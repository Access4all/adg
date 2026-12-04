---
navigation_title: "Focus traps"
position: 5
---

# Focus traps

**A focus trap keeps keyboard focus inside a modal dialog and off the page behind it. There are two common ways to build one.**

[[_TOC_]]

## What the trap is for

A modal sits on top of the page. The content behind it is unavailable. Without a trap, `Tab` lands on covered links and buttons behind the dialog, which is confusing.

WCAG does not prescribe how the trap works. [SC 2.1.2 No Keyboard Trap](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html) only requires that users can leave it, for example with `Esc` or a close button.

## Two variants

### Native: page inert, browser UI reachable

A `<dialog>` opened with [`showModal()`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/showModal) makes the rest of the page [`inert`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert). `Tab` moves through the dialog's controls. After the last control, the browser follows [sequential focus navigation](https://html.spec.whatwg.org/multipage/interaction.html#sequential-focus-navigation) and usually moves focus to its own UI, for example the address bar. Tabbing back into the page returns to the dialog.

This is the default behaviour of the native `<dialog>`. It lets keyboard users open a new tab or copy the URL while the dialog is open. The W3C Accessible Platform Architectures Working Group recommends keeping it (see the [APA comment on WHATWG HTML issue 8339](https://github.com/whatwg/html/issues/8339#issuecomment-1822591131)).

Details vary by browser. In Safari, for example, `Tab` does not reach the address bar by default.

### Scripted: `Tab` wraps inside the dialog

A script cancels `Tab` on the last control and focuses the first one, and vice versa for `Shift + Tab`:

```javascript
dialog.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
})
```

This variant is still widespread. The [APG modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) describes it, and packages such as [`focus-trap`](https://github.com/focus-trap/focus-trap) use it. It was the practical way to keep focus off the background before `inert` and `<dialog>` were widely supported.

The trade-off: `Tab` alone never reaches the browser UI. Users need shortcuts like `Ctrl + L` / `Command + L` or `F6` (see [How to browse websites using a keyboard only](/knowledge/keyboard-only/browsing-websites/)).

## Recommendation

- Prefer a native `<dialog>` with `showModal()` (or the command `show-modal`). There is no need to add a `Tab` wrap on top of it.
- `showModal()` focuses the first focusable element, or the element with `autofocus`. On close, focus returns to the previously focused control. See the [dialog focusing steps](https://html.spec.whatwg.org/multipage/interactive-elements.html#dialog-focusing-steps).
- `Esc` fires [`cancel`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/cancel_event), then [`close`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/close_event). Call `preventDefault()` on `cancel` to keep the dialog open, for example to confirm unsaved changes.
- A custom dialog needs its own focus management and `Esc` handler. Set `inert` on the rest of the page. Whether you also wrap `Tab` is a design decision. See [How to implement websites that are ready for keyboard only usage](/knowledge/keyboard-only/how-to-implement/#focus-management).
- A close button at the bottom of a long dialog helps in both variants.

## Examples

- [Modal dialog](/examples/widgets/dialog/#modal-dialog) (native, this guide)
- [Custom modal dialog (legacy)](/examples/widgets/dialog/#custom-modal-dialog-legacy) (scripted wrap, this guide)
- [APG: Modal Dialog Example](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/dialog/) (scripted wrap)
- [There is No Need to Trap Focus on a Dialog Element (CSS-Tricks)](https://css-tricks.com/there-is-no-need-to-trap-focus-on-a-dialog-element/)

## You could also be interested in

- [Dialog widget](/examples/widgets/dialog/)
- [How to implement websites that are ready for keyboard only usage](/knowledge/keyboard-only/how-to-implement/)
- [How to browse websites using a keyboard only](/knowledge/keyboard-only/browsing-websites/)
