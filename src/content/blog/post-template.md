---
title: The symptom or the error, in the words someone would search for
summary: One sentence saying what broke and what fixed it. Shown in the post list.
date: 2026-12-25
icon: edit-note
tone: tertiary
tags: [Template]
draft: true
---

What broke or what you wanted to do, in two or three sentences. Say what you expected and what happened instead. Include the exact error message, because that is what people search for. If there is no error (a silent failure), say so and describe the symptom.

```text
error: paste the exact message here
```

## Environment

| Tool | Version |
| --- | --- |
| OS / distro | NixOS 26.05 |
| Main tool | Qt 6.12 |

## What I tried

1. The first idea, and why it didn't work.
2. The second one. Failed attempts save the reader time, so keep them.

## The solution

Name the file being changed, like `src/lib/posts.ts`, then show the code. It should be complete enough to copy and paste.

```ts
const posts = await getCollection('blog');
```

## Why it works

Explain the root cause in a few sentences. Say what you confirmed and what you are only assuming.

> Link the docs or the issue that explains it.

| Before | After |
| --- | --- |
| Value | Value |

## Takeaways

- What you would tell your past self.
- The check you would run first next time.

<!--
Before publishing:
- Rename this file. The file name becomes the URL, so use lowercase words and dashes.
- Change title, summary, date, icon, tone and tags.
- Delete the `draft: true` line.
- Remove sections that don't apply (Environment, the table) and delete this comment.
-->
