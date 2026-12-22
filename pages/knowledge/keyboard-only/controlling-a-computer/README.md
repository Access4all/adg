---
navigation_title: "Controlling a computer"
position: 1
---

# Controlling a computer with a keyboard only

**Many users control a computer using keyboard only, so no mouse or similar pointing device is available. Thus, it's crucial that any software (including websites) is operable by keyboard only. This does not only benefit disabled users, but also power users.**

Are you here to make a website work without a mouse? Then go straight to [how to browse websites using a keyboard only](/knowledge/keyboard-only/browsing-websites/) or [how to implement websites that are ready for keyboard only usage](/knowledge/keyboard-only/how-to-implement/).

[[_TOC_]]

## Keyboard shortcuts

Keyboard shortcuts trigger certain functionalities, be it system wide or application specific. Usually, they are combinations of at least one modifier key and any other key. Typical modifier keys are:

- On Windows: `Windows`, `Ctrl`, `Alt`, and `Shift`
- On macOS: `Command`, `Control`, `Option`, and `Shift`

The following lists show some well known shortcuts for Windows and macOS. Similar shortcuts exist for Linux and other systems.

### System wide shortcuts

#### System wide shortcuts on Windows

- `Windows`: Toggle the Start menu
- `Alt + Tab`: Switch between open windows
- `Alt`: Focus the menu of the current application (if available)
- `Tab`: Jump between focusable controls
- `Enter`: Confirm something (for example close a dialog and apply changes)
- `Space`: Activate the focused control (often used interchangeably with `Enter`)
- `Esc`: Cancel something (for example close a dialog without applying changes)
- `Ctrl + Shift + Esc`: Open the Task Manager
- `Ctrl + Alt + Del`: Open the security screen (for example to lock the computer or to sign out)

#### System wide shortcuts on macOS

- `Command + Space`: Toggle the Spotlight search
- `Command + Tab`: Switch between open applications
- `Control + F2`: Focus the menu bar (on many keyboards, you also need to press `Fn`)
- `Tab`: Jump between focusable controls
- `Return`: Confirm something (for example close a dialog and apply changes)
- `Space`: Activate the focused control
- `Esc`: Cancel something (for example close a dialog without applying changes)
- `Option + Command + Esc`: Force an application to quit

**Notice:** by default, `Tab` may skip some controls on macOS, for example buttons. To reach more of them, turn on "Keyboard navigation" in `System Settings` -> `Keyboard`. To control the whole system by keyboard, turn on "Full Keyboard Access" in `System Settings` -> `Accessibility` -> `Keyboard`.

Once the focus is in a menu, use the arrow keys to browse it. Press `Enter` (or `Return` on macOS) to activate the focused item.

### Application specific shortcuts

Most of the following shortcuts are common to a wide set of applications.

#### Application specific shortcuts on Windows

- `Ctrl + C`: Copy
- `Ctrl + V`: Paste
- `Ctrl + F`: Find
- `Ctrl + S`: Save
- `Ctrl + O`: Open
- `Ctrl + T`: Open tab
- `Ctrl + W`: Close window (or tab)
- `Alt + F4`: Exit application

#### Application specific shortcuts on macOS

- `Command + C`: Copy
- `Command + V`: Paste
- `Command + F`: Find
- `Command + S`: Save
- `Command + O`: Open
- `Command + T`: Open tab
- `Command + W`: Close window (or tab)
- `Command + Q`: Exit application

These lists are far from complete. Each application may offer additional shortcuts. You usually find them to the right of a menu item:

![Example of an edit menu: each item shows its shortcut on the right, for example "Ctrl+C" next to "Copy"](_media/edit-menu-with-shortcuts.png)

### Quick keys

In some Windows menus, a specific character of an item name is __underlined__: if the menu is open and focused, this means you can quickly activate the item using this key.

![Preferences menu of NVDA](_media/preferences-menu-of-nvda.png)

macOS menus do not have quick keys. Instead, type the first letters of an item's name to jump to it.

## Why no mouse?

Many users do not use a mouse (or similar pointing device):

- Either they cannot control one due to a motor impairment.
- Or they simply do not want to control one as they are power users (see below).

## Keyboard only navigation

Computers (and all their standard software) can be controlled without a pointing device (for example a mouse) by using system wide and application specific keyboard shortcuts and quick keys.

Even for users who are not able to control a common keyboard, there are various special input devices. Sometimes called "switches", they are tailored to the needs of different user groups. The complexity of these devices varies a lot, some of them having only a few buttons. But in general they are "mimicking" default keyboards and offer similar interaction opportunities.

So by making sure that your websites are controllable with a default keyboard, you automatically take care of many other special input devices. Read on to learn [how to browse websites using a keyboard only](/knowledge/keyboard-only/browsing-websites/).

## Becoming a power user (optional)

Power users know and use their often used applications' keyboard shortcuts: it makes them much faster than average users, as they do not need to switch between keyboard and mouse all the time.

This is a good example of a win-win situation: when you optimise a website for one particular group (for example motor impaired users), you often also optimise it for other groups (for example power users).

For the future, we suggest you try to use keyboard shortcuts instead of your mouse. This way, you will automatically test your own implementations for keyboard only accessibility while developing them.

## You could also be interested in

Knowledge is power! Our guide has more to offer about:

- [How to browse websites using a keyboard only](/knowledge/keyboard-only/browsing-websites/)
- [Skip navigation links](/knowledge/keyboard-only/skip-navigation-links/)
- [How to implement websites that are ready for keyboard only usage](/knowledge/keyboard-only/how-to-implement/)
- [Focus traps](/knowledge/keyboard-only/focus-trap/)
- [Relevant combinations of screen readers and browsers](/knowledge/screen-readers/relevant-combinations/)
