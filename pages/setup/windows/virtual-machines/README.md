---
navigation_title: "Virtual Machines"
position: 2
---

# Setting up a Windows virtual machine

**Microsoft no longer offers ready-made Windows virtual machine images. But you can still get a Windows environment for testing purposes free of charge: download a Windows installation image (ISO) and install it in a virtual machine yourself.**

[[_TOC_]]

## Downloading Windows

We recommend the evaluation version of Windows 11 Enterprise. It is free, runs for 90 days, and does not need a product key.

- Go to [Windows 11 Enterprise (Microsoft Evaluation Center)](https://www.microsoft.com/en-us/evalcenter/evaluate-windows-11-enterprise). You need to fill in a short registration form before downloading.
- Choose the ISO that matches the processor of your computer:
    - **x64** for most Windows and Linux computers, and for Macs with an Intel processor.
    - **Arm64** for Macs with Apple silicon (M1 or newer), and for Windows computers with an Arm processor.

If you already own a Windows 11 licence that you can use for the virtual machine, you can download the regular version instead: [Windows 11 for x64](https://www.microsoft.com/en-us/software-download/windows11) or [Windows 11 for Arm64](https://www.microsoft.com/en-us/software-download/windows11arm64).

## Installing Windows in a virtual machine

To run Windows, you need virtualisation software. We describe the setup with VMware:

- [VMware on macOS](/setup/windows/vmware-on-macos)
- [VMware on Windows and Linux](/setup/windows/vmware-on-windows-linux)

You can use whatever virtualisation software you are familiar with, as long as it supports Windows 11 on your computer's processor.

Notice: VMware Workstation Pro does not run on Windows computers with an Arm processor. On these, use another virtualisation software, for example Hyper-V, which is included in the Pro and Enterprise editions of Windows 11.

There is no predefined user or password: you set up your own account during the installation of Windows. For the evaluation version, Microsoft requires you to sign in with a Microsoft account, which you can create for free.

## When the evaluation period ends

After 90 days, the desktop background turns black, and Windows shuts down every hour. You then need to set up a new virtual machine. So do not keep any important data in it, and take note of the software and settings you need for testing.

## Changing the keyboard layout

Be sure to change the virtual machine's keyboard layout to your preferred one, as described here: [Manage the language and keyboard/input layout settings in Windows (Windows Support)](https://support.microsoft.com/en-us/windows/hardware/input-devices/manage-the-language-and-keyboard-input-layout-settings-in-windows).
