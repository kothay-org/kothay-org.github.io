---
title: Getting Started
description: Install Kothay and start organising files and folders with tags.
slug: 0.3.0/getting-started
---

Kothay is a CLI+TUI tool for organising files and folders with tags.

**Kothay** (pronounced *ko-thai*) takes its name from the Bengali word **কোথায়**, meaning *where?*

## Installation

You can download one of the prebuilt binaries for your platform [here](https://github.com/shsiddhant/kothay/releases).
The binary can be placed somewhere on your `PATH`.

Verify the installation:

```bash
kothay --version
```

## Your First Tags

Let's tag a few files and directories.

```bash
kothay tag -t Lang/Go -t Code ./mone-pore ./kothay
kothay tag -t Docs,Format/markdown README.md
```

Tags can be hierarchical, with / separating levels. You can attach multiple tags to the same resource.

Tag matching is case-insensitive. For example, `Go`, `go`, and `GO` refer to the same tag.

## Find Resources

Use find to locate resources by tag:

```bash
# Matches files/directories tagged with "Lang/Go" or "Go"
kothay find Go

# Filter results by type
kothay find --files Code
kothay find --dirs Lang/Go

# Find resources tagged with both Go and CLI
kothay find Go CLI

# List all tagged files and directories
kothay find
```

## Explore the TUI

Kothay also provides an interactive TUI for browsing tags and navigating the filesystem.

```bash
kothay tui
```

The TUI has two tabs:

* **Index:** Browse tags, filter resources, and remove tags.
* **Browser:** Navigate the filesystem and attach tags to resources.

See the [TUI documentation](/0.3.0/tui) for navigation and keybindings.

## What's Next?

* [CLI Reference](/0.3.0/cli) for all available commands and flags.
* [TUI Overview](/0.3.0/tui) to learn about the interactive TUI.
