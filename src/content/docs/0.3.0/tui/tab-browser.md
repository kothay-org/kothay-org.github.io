---
title: Browser Tab
description: Browse the filesystem, select files and directories, and attach tags. sidebar
sidebar:
  order: 3
slug: 0.3.0/tui/tab-browser
---

A ranger-like filesystem browser for navigating directories and tagging files and directories.

* **Navigation:** Browse directories using vim-like navigation.
* **Selection:** Select multiple files and directories with `Space` for bulk actions.
* **Tagging:** Attach tags to selected resources using `:tag`.
* **Dotfiles:** Toggle the visibility of hidden files with `Ctrl+h`.

## Keybinds

Use the global navigation and selection keybindings described in the [TUI Overview](/0.3.0/tui/#global-keybinds). The following keybindings are specific to the Browser tab.

| Key       | Action                                 |
| --------- | -------------------------------------- |
| `←` / `h` | Navigate to parent directory           |
| `→` / `l` | Enter directory (only for directories) |
| `Ctrl+h`  | Toggle dotfiles visibility             |

## Commands

Press `:` to open the command bar, `Enter` to execute, or `Esc` to cancel.

### `:cd` - Change Directory

Change the current directory.

#### Syntax

```text
:cd [path]
```

* If no path is provided, navigates to the home directory.
* Relative paths are resolved against the current directory.
* `~` can be used to refer to the home directory.

Examples:

```text
:cd
:cd ~/Documents
:cd ../
:cd /mnt/WD
```

### `:tag` - Attach Tags

Attach one or more tags to files or directories.

#### Syntax

```text
:tag <tag>...
```

* At least one tag is required.
* Separate multiple tags with spaces.
* Quote tags containing spaces or escape spaces with `\`.

Examples:

```text
:tag Lang/Go
:tag "doctor who" media
:tag green\ butterfly Theme/memory
```

#### How it works

`:tag` applies tags to items in the Browser.

* If one or more resources are selected, tags are applied to those resources.
* If nothing is selected, tags are applied to the current (hovered) item.

Explicit selections take precedence over the current item.
