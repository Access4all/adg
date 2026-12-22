---
navigation_title: "In tables"
position: 10
---

# Forms within tables

**Sometimes it is necessary to have form controls within tables. And while tables provide their own labelling mechanism, it is important that each and every control still has its dedicated label.**

[[_TOC_]]

Forms in tables are rather rare, but they can be a necessity. Be sure though you are using tables not simply for layout purposes - the days of layout tables are long gone. Forms in tables only make sense if they are handling data that has a tabular structure itself.

It is important that the table itself is marked up properly using table headers `<th>` (see [General good table example](/examples/tables/good-example)). This allows navigating the table (and the contained form controls) using desktop screen readers' table navigation: simply press `Ctrl + Alt + Up/Down/Left/Right` when inside a table (see [How to handle tables](/examples/tables/handling)).

But what about navigation in focus mode (using the `Tab` key)?

## Table headers instead of labels?

As we know from from [General good form example](/examples/forms/good-example), each and every form control ought to have its own label.

But when placing form controls into a table, one could argue that proper table headers should be a suitable substitute for "real" labels. Technically speaking, this sounds reasonable.

So take a look at the following example and try to navigate it using the `Tab` key:

[Example](_examples/form-controls-without-labels-in-a-table)

Most browser / screen reader combinations announce both the table's column and row headers like a charm in focus mode. For example, when focusing the "insurance" checkbox in the row "DHL":

> Insurance. DHL. checkbox not checked.

In the following VoiceOver/macOS announcement, neither table header is read:

> unticked, tickbox

The insurance checkboxes and comment fields have no accessible names, so users cannot select them by name with voice control.

## No, real labels!

We can fix this by simply adding real `<label>` elements for each form control, then hide them visually (see [Hiding elements visually by moving them off-screen](/examples/hiding-elements/visually)).

[Example](_examples/form-controls-with-labels-in-a-table)

This makes the whole thing work more reliably.

## Optional: alternative using ARIA?

As we know from [Placing non-interactive content between form controls](/examples/forms/non-interactive-content), elements can be associated to a form control by using `aria-describedby`. So instead of using real `<label>` elements, we could try to associate the table headers with the form controls.

[Example](_examples/form-controls-without-labels-in-a-table-fixed-with-aria)

But like in the very first example, JAWS seems to only announce the column headers. Also, this clearly violates our rule that each and every input needs its dedicated label.

So we can barely call this a real improvement, and we recommend to just use plain labels (without any ARIA).
