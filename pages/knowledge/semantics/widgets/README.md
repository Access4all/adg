---
navigation_title: "Widgets"
position: 3
---

# Widgets simply working for all

**HTML supports interactive controls for most requirements. But what about additional interaction patterns that do not offer an HTML equivalent? The key is to use semantic HTML and standard controls where possible, enhance them with ARIA when needed, style them with CSS, and add interactivity with JavaScript. This approach leverages native browser behavior and ensures widgets work for everyone.**

[[_TOC_]]

## The principle

When creating custom widgets, start with semantic HTML and standard form controls. These provide built-in accessibility features, keyboard support, and screen reader compatibility. Then:

1. **Enhance with ARIA** when semantic HTML alone isn't sufficient
   - **Important:** Pay attention to the robustness of ARIA roles and attributes used, as browsers and screen readers still differ quite a lot in how certain ARIA roles and attributes are interpreted. Always test with multiple assistive technology combinations.
2. **Style with CSS** to achieve the desired visual design
3. **Add interactivity with JavaScript** to create the widget behavior

This approach ensures that widgets work out of the box for keyboard users and screen reader users, while still allowing complete visual customization.

## Using ARIA for complex widgets

For widgets that don't have a direct HTML equivalent (like tablists, accordions, or carousels), ARIA provides the necessary semantic structure. ARIA roles, states, and properties communicate the widget's structure and behavior to assistive technologies.

**Note on robustness:** When using ARIA, be aware that browser and screen reader support varies. Different combinations interpret ARIA roles and attributes differently. Always test your implementation with multiple assistive technology combinations to ensure robust accessibility across different platforms.

### Example: Tablists

A tablist allows users to toggle the visibility of content panels. The recommended approach is to use ARIA roles and attributes following the [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/). This provides:

- Proper semantic structure that screen readers understand
- Robust keyboard navigation with focus management
- Clear communication of relationships between tabs and panels
- Accurate announcement of the active state

For detailed information and implementation examples, see [Tablists](/examples/widgets/tablists).

## Alternatives to dragging

If people can reorder a list by dragging, also offer **Move up** and **Move down** buttons. These let people make the same changes without pressing and holding while moving the pointer. The same buttons can also provide a keyboard alternative.

Check both ways of moving items:

- Use a mouse, pen or touchscreen to move items by clicking or tapping without dragging. See [WCAG 2.2: Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) and [W3C technique G219](https://www.w3.org/WAI/WCAG22/Techniques/general/G219) for examples.
- Use the keyboard alone to move items. See [WCAG 2.2: Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html). A keyboard shortcut alone does not help someone who uses a pointer and cannot drag.

## Best practices

Regardless of which approach you choose:

- **Start with semantic HTML** - Use the most appropriate HTML element for the job
- **Enhance with ARIA when needed** - Add ARIA roles, states, and properties for complex widgets
- **Ensure keyboard accessibility** - All interactive elements must be keyboard accessible
- **Test with assistive technologies** - Verify that screen readers announce widgets correctly
- **Follow established patterns** - Use the [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) as a reference

For more examples of accessible widgets, see [Interactive widgets](/examples/widgets).
