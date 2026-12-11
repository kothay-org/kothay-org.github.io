---
title: Index Tab
description: Browse tags with multi-select filtering, open matching files or
  directories, and remove tags.
sidebar:
  order: 2
slug: 0.3.0/tui/tab-index
---

A two-pane view for browsing tags and their associated files and directories.

* **Tags** (left): Browse available tags and select multiple tags with `Space` to filter matching resources. Tag counts are displayed beside each tag.
* **Resources** (right): Browse matching files and directories. Open a resource with `o`, or select multiple resources with `Space` for bulk actions.

## Keybinds

Use the global navigation and selection keybindings described in the [TUI Overview](/0.3.0/tui/#global-keybinds). The following keybindings are specific to the Index tab.

| Key       | Action                                                     |
| --------- | ---------------------------------------------------------- |
| `←` / `h` | Focus Tags pane                                            |
| `→` / `l` | Focus Resources pane                                       |
| `o`       | Open path with `xdg-open` (When resources pane is focused) |

## Commands

Press `:` to open the command bar, `Enter` to execute, or `Esc` to cancel.

### `:untag` - Remove Tags

#### Syntax

```text
:untag <tag>...
:untag --all | -a
:untag
```

* Separate multiple tags with spaces.
* Quote tags containing spaces or escape the spaces with `\`.
* Use `--` to mark the end of options. Arguments following it are treated as positional arguments, even if they begin with `-`.

Examples:

```text
:untag Lang/Go
:untag "galois theory" mathematics
:untag galois\ theory
:untag --all
:untag -- -important
```

`--all` (`-a`) cannot be combined with explicit tag arguments.

#### How it works

**1. Target paths**

`:untag` removes tags from the items selected in the **Resources** pane.

* If nothing is selected, it uses the current (hovered) item in the resources pane.
* If **Tags** pane is focused and no **Resources** items are selected, the command returns an error. It doesn't fall back to the current item in another pane.

**2. Tags removed**

The command determines which tags to remove in this order:

| Command                       | Behavior                                    |
| :---------------------------- | :------------------------------------------ |
| `:untag --all` or `:untag -a` | Remove all tags from the target paths.      |
| `:untag <tag>...`             | Remove only the specified tags.             |
| `:untag`                      | Remove the tags currently selected in Tags. |

If no tags are selected in the **Tags** pane, a bare `:untag` shows an error.
