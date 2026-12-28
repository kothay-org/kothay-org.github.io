---
title: CLI Reference
description: Reference for Kothay flags and commands.
slug: 0.4.0/cli
---

```bash
Usage: kothay <command> [flags]
```

## Global Flags

All commands accept the following flags.

| Flag              | Description                              |
| :---------------- | :--------------------------------------- |
| `-h`, `--help`    | Show context-sensitive help              |
| `--db=STRING`     | Path to the database file (`$KOTHAY_DB`) |
| `-v`, `--verbose` | Enable verbose output                    |
| `--version`       | Show version number and quit             |

The default database is stored at `$XDG_DATA_HOME/kothay/index.db`.

Set the `KOTHAY_DB` environment variable to override the default database path.

The global `--db` flag takes precedence over both the default database and the environment variable.

## Tag Behavior

* **Case-insensitive:** Tag matching is case-insensitive. Go, go, and GO refer to the same tag.
* **Casing preservation:** The casing used when a tag is first created is preserved. Subsequent references with different casing use the existing tag.
* **Hierarchical:** Tags can contain / to represent hierarchy, such as Lang/Go.

This behavior also carries over to the TUI.

## Commands

### tag

Attach one or more tags using `-t` / `--tags` (repeatable or comma-separated). Hierarchical tags separated by `/` are supported.

```bash
Usage: kothay tag --tags=TAGS,... <paths> ... [flags]
```

#### Flags

| Flag                    | Description                                    |
| :---------------------- | :--------------------------------------------- |
| `-t`, `--tags=TAGS,...` | Tags to attach (repeatable or comma-separated) |

#### Examples

```bash
kothay tag -t Lang/Go -t Code ./mone-pore ./kothay
kothay tag -t Docs,Format/markdown README.md
```

### untag

Remove specific tags or clear all tags from given paths.

```bash
Usage: kothay untag --tags=TAGS,... --all <paths> ... [flags]
```

#### Flags

| Flag                    | Description                                    |
| :---------------------- | :--------------------------------------------- |
| `-t`, `--tags=TAGS,...` | Tags to remove (repeatable or comma-separated) |
| `--all`                 | Remove all tags from the given paths.          |

The above flags are mutually exclusive and exactly one of the two must be used at a time.

#### Examples

```bash
kothay untag -t Lang/Go Projects/memory.fm
kothay untag --all Non-Git/fetch-github-repos
```

### find

Search by full tag or tag segment, or omit arguments to list all tagged items.

```bash
Usage: kothay find [<tags> ...] [flags]
```

#### Flags

| Flag            | Description                                    |
| :-------------- | :--------------------------------------------- |
| `-f`, `--files` | Only show files.                               |
| `-d`, `--dirs`  | Only show directories.                         |
| `-0`, `--null`  | Output NUL-delimited paths instead of newline. |

#### Examples

```bash
# Matches files/directories tagged with "Lang/Go" or "Go"
kothay find Go

# Filter results by type
kothay find --files Code
kothay find --dirs Lang/Go

# Find resources tagged with both Go and CLI
kothay find Go CLI

# Pipe NUL-delimited results safely into xargs
kothay find --null --files Format/markdown | xargs -0 wc -l

# List all tagged files and directories
kothay find
```

### ls

List tags attached to a specific path, or list all known tags.

```bash
Usage: kothay ls [<path>] [flags]
```

#### Examples

```bash
# List tags attached to a specific directory or file
kothay ls Projects/phire/
# Output:
# Code
# Theme/memory

# List all known tags across your database
kothay ls
```

### rename

Rename an existing tag.

```bash
Usage: kothay rename <old> <new> [flags]
```

Note that `<old>` must exist and `<new>` must not already exist (case-insensitive); otherwise, the command returns an error.

#### Examples

```bash
kothay rename Theme/memory Theme/nostalgia
```

### tui

Launch interactive TUI.

```bash
Usage: kothay tui [flags]
```

#### Examples

```bash
# Open the TUI using the default database.
kothay tui

# Open the TUI against a separate database file
kothay --db=~/kothay_books.db tui
```

### version

Show detailed version information.

```bash
Usage: kothay version [flags]
```

#### Examples

```bash
kothay version
# Output
# kothay version 0.4.0
# Commit:     f2e7741ce41dc72aec713afd3894c77afef58661
# Built:      2026-12-28T16:42:35Z
# Go version: go1.27.5
# OS/Arch:    linux/amd64
#
# Copyright (C) 2026 Siddhant Sharma
# License GPLv3+: GNU GPL version 3 or later <http://gnu.org/licenses/gpl.html>
#
# This is free software; you are free to change and redistribute it.
# There is NO WARRANTY, to the extent permitted by law.
```
