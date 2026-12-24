---
slug: folder-in-use
title: When Windows won't let you delete an Android project
description: What is holding the folder open, and the command that lets go of it.
---

You try to delete an old project and Windows says the folder is in use. You close the terminal and it's still in use. You close your editor and nothing changes.

## What's holding it

Usually something you can't see:

- **Gradle.** After a build it stays running in the background so the next one starts sooner.
- **Your editor's language servers.** VS Code's Kotlin, Java and Gradle extensions each run a program that keeps files in `.gradle` and `.kotlin` open.
- **`jetstart dev`**, if one is still running in a terminal you forgot about.

## Let go of it

From inside the project folder:

```bash
jetstart clean
```

It stops those programs and removes the `.gradle`, `.kotlin` and `.jetstart` folders. They're all made again the next time you build. Your code isn't touched.

:::warning
On Windows this closes every running `java.exe`, not only the ones from this project. Save your work in any other Java program first.
:::

## The other options

To free up disk space, also remove the build output. The next build will take longer.

```bash
jetstart clean --build
```

To delete the project as well, run it from the folder above:

```bash
jetstart clean my-old-app --delete
```

This deletes the whole folder and doesn't go through the Recycle Bin, so check the name first.

If the folder still won't go, your editor probably has it open. In VS Code, press Ctrl+Shift+P, choose Close Folder and run the command again.
