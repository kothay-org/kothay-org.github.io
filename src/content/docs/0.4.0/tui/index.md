---
title: Overview
description: Launch and navigate kothay TUI.
sidebar:
  label: Overview
  order: 1
slug: 0.4.0/tui
---

Launch interactive TUI with `tui` command.

```bash
# Open the TUI using the default database.
kothay tui

# Open the TUI against a separate database file
kothay --db=~/kothay_books.db tui

# Or using the KOTHAY_DB environment variable
env KOTHAY_DB=~/kothay_books.db kothay tui
```

## Tabs

There are two tabs - [**Index**](/0.4.0/tui/tab-index) and [**Browser**](/0.4.0/tui/tab-browser). You can switch between them with the `Tab` key.

| Tab         | Main actions                                    |
| :---------- | :---------------------------------------------- |
| **Index**   | Filter by tags, open with `o`, `:untag`         |
| **Browser** | Browser the filesystem, toggle dotfiles, `:tag` |

## Layout

* **Content:** Shows active tab's content.
* **Status line:** Shows the current mode (NORMAL or COMMAND) and information about the active list, such as item, selected, and hidden selected counts.
* **Bottom Bar:** Shows keybinds by default (`?` to toggle compact/full). Pressing `:` opens the command bar in its place.

## Global Keybinds

| Key               | Action                                       |
| :---------------- | :------------------------------------------- |
| `Tab`             | Next tab                                     |
| `:`               | Open command mode                            |
| `?`               | Toggle full/compact help                     |
| `q`               | Quit                                         |
| `Space`           | Toggle selection                             |
| `c`               | Clear selection in the focused list          |
| `ctrl+a`          | Select all visible items in the focused list |
| `↑` / `k`         | Up                                           |
| `↓` / `j`         | Down                                         |
| `g` / `home`      | Go to start                                  |
| `G` / `end`       | Go to end                                    |
| `ctrl+u`          | Half page up                                 |
| `ctrl+d`          | Half page down                               |
| `pgup` / `ctrl+b` | Page up                                      |
| `pgdn` / `ctrl+f` | Page down                                    |

## Commands

Press `:` to open the command bar, `Enter` to execute, or `Esc` to cancel.

Command arguments are separated by whitespace. To include whitespace in an argument, either quote it with single/double quotes or escape it with `\`.

The global commands `:q` and `:quit` exit the TUI.

For tab-specific commands, see the respective [**Index**](/0.4.0/tui/tab-index#commands) and [**Browser**](/0.4.0/tui/tab-browser#commands) documentation.
