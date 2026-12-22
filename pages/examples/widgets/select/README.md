---
navigation_title: "Select"
position: 10
---

# Customizable select (or: custom select, styled combobox)

**The native `<select>` element is accessible by default, but its styling was limited for a long time. Modern CSS changes this: you can style the native element instead of rebuilding it with JavaScript.**

[[_TOC_]]

## General requirements

- Use a native `<select>` if users choose one value from a longer list. For a few options, radio buttons are often easier to use.
- Prefer the native element: it brings its role, name, value, and keyboard support with it.
- Do not rebuild it with `<div>` elements and ARIA just for visual reasons.
- Connect a visible `<label>` to it.
- For filtering options by text, see [Autosuggest widget (or: autocomplete, lookahead, typeahead)](/examples/widgets/autosuggest).
- For navigation, see [Dropdown widget (or: menu, pulldown)](/examples/widgets/dropdown).

## Browser support

As of December 2026, `appearance: base-select` works in:

- Chrome and Edge: since version 135.
- Safari: since version 27.
- Firefox: not yet, only behind a flag.

So use it as a progressive enhancement: other browsers show their standard `<select>`, which remains fully usable. For the current state, see [Customizable select (caniuse.com)](https://caniuse.com/customizable-select).

## Proof of concept

Before you go on, please read [What is a "Proof of concept"?](/examples/widgets/proof-of-concept).

[Example](_examples/customizable-select)

### Implementation details

Some interesting peculiarities:

- `appearance: base-select` is set on both the `<select>` and its list of options, `::picker(select)`. It is wrapped in `@supports`, so other browsers ignore it.
- `<selectedcontent>` shows a copy of the selected option inside the button. The `<button>` is only there for styling: the `<select>` itself receives the focus.
- The colour swatches are decorative. They are empty elements with `aria-hidden="true"`, and each option has a visible text.
- The browser provides the keyboard support: `Space` opens the list, `Up`/`Down` move between the options, `Enter` selects, and `Esc` closes the list. No JavaScript is needed.
- The selected option has a checkmark (`::checkmark`), so it is not marked by colour alone.

### What to watch out for

- **Text in options:** Each option needs a meaningful text. Avoid emojis as icons: older browsers remove the tags in an option, but keep the text. The emoji then becomes part of the option's name, despite `aria-hidden`.
- **No interactive content:** Do not place links, buttons, or inputs into an option.
- **Contrast and focus:** You replace the browser's design, so you are responsible for sufficient contrast and a visible focus. Also check the forced colours mode.
- **Zoom and long texts:** Options do not wrap by default. Set `white-space: normal`, so long texts are not cut off.
- **Mobile devices:** The styled list replaces the operating system's own picker. Make sure that options are big enough to tap.
- **Screen readers:** Test your implementation with the [Relevant combinations of screen readers and browsers](/knowledge/screen-readers/relevant-combinations).

If you do not need a custom design for the options, keep the standard `<select>`.
