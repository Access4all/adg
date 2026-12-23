---
navigation_title: "VMware on Windows & Linux"
position: 4
---

# Configuring VMware Workstation Pro on Windows (and Linux)

**Even if you are already running Windows as your operating system, it is highly recommended making the initial effort needed to set up another Windows within a virtual machine, configured specifically for accessibility testing. This keeps your own system clean and makes accessibility testing much more comfortable.**

[[_TOC_]]

![VMware Workstation Pro logo](_media/vmware-workstation-pro-logo.png)

## Windows vs. Linux

While the following instructions are written specifically for the Windows version of VMware Workstation Pro, they should be applicable in a similar way to the Linux version.

## Downloading Windows

Before you proceed, be sure you have downloaded a Windows ISO as described here: [Setting up a Windows virtual machine](/setup/windows/virtual-machines).

## Installing VMware Workstation Pro

[VMware Workstation Pro](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion) is free of charge and does not need a licence key. To download it, you need to create a free account on [Broadcom](https://www.broadcom.com/). For details, see [Download and license VMware Desktop Hypervisor (Broadcom)](https://knowledge.broadcom.com/external/article/368667/download-and-license-vmware-desktop-hypervisor.html).

Be sure to use version 17.5.2 or newer, as older versions still require a licence. Newer versions are named after their release date, for example 25H2.

## Creating the virtual machine

After installing and launching VMware Workstation Pro, click `Create a New Virtual Machine` and follow the wizard. The exact wording and order of the steps may differ between versions:

- Select the Windows ISO you have downloaded as installer disc image.
- If you are asked for the guest operating system, choose `Microsoft Windows` and `Windows 11 x64`.
- If you are asked for a product key, leave the field empty when using the evaluation version.
- Choose a proper location, for example `C:\Virtual Machines\Accessibility Testing`.
- Choose to encrypt only the files needed to support a TPM, which is faster than encrypting all files. The encryption is needed because Windows 11 requires a Trusted Platform Module (TPM), which VMware then adds to the virtual machine automatically.
- Choose an encryption password and store it safely: it cannot be recovered. Optionally, let VMware remember it in the Windows Credential Manager.
- Assign at least 64 GB of disk space, as [required by Windows 11 (Microsoft)](https://www.microsoft.com/en-us/windows/windows-11-specifications).
- On the last page, click `Customize Hardware` and make sure the VM has at least 4 GB of memory and 2 processor cores. Leave the network connection set to `NAT`, so the VM can connect to the internet through your computer.

## Booting up the VM for the first time

- Start the VM. If you are prompted to press a key to boot from the CD or DVD, click into the VM and do so quickly.
- Go through the Windows installation process. You set up your own user account along the way. For the evaluation version, you need a Microsoft account for this.
- Once Windows is running, choose `VM` -> `Install VMware Tools` in the menu bar of VMware Workstation Pro, and run the installer inside the VM. This improves display, mouse and keyboard integration.
- Take a snapshot: `VM` -> `Snapshot` -> `Take Snapshot`. This allows you to easily go back to a clean state later.

## Improving seamless integration

### Emulating the Insert key

Windows desktop screen readers rely heavily on the `Insert` key.

![Insert key on a keyboard](_media/insert-key-on-a-keyboard.png)

This key is not easily available on some keyboards, so you may have to emulate it. The easiest way to do this is using the SharpKeys software.

- SharpKeys translates any given key to any other (in the VM itself).
- In the VM, download [SharpKeys](https://apps.microsoft.com/detail/XPFFCG7M673D4F?hl=en-US), install and launch it.
- Click `Add`, then map any key you like (for example the right `Alt` key `E0_38`) to `Insert` key `E0_52`.
- Click `OK` and `Write to Registry`.
- Restart the VM.

## Working seamlessly with the VM

We recommend you play around with "Single Window" and "Unity" modes to find out what fits you best.
