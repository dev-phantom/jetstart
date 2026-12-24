---
slug: reload-or-rebuild
title: Which changes reload, and which need a full build
description: How JetStart decides, and three cases that catch people out.
---

JetStart has two ways to update your app. A hot reload sends new code to the app while it runs. A full build runs Gradle and installs the app again. You don't choose between them, but it helps to know which one you're about to get.

| You save | You get |
| --- | --- |
| Any `.kt` file | Hot reload |
| An XML file, such as `strings.xml` or the manifest | Full build |
| `build.gradle` or `settings.gradle` | Full build |
| A `.kt` file that doesn't compile | An error in the terminal, then a full build |

## Saving Kotlin and XML together

Changes made within 300 milliseconds of each other are handled as one. If that group has anything besides Kotlin in it, the whole group gets a full build. So if you add a string and use it in the same "save all", expect to wait for Gradle. That's the right result, because the Kotlin wouldn't compile without the new string.

## A new import

An import is fine if the library is already in your project. The class is there, so the file compiles and reloads.

If the library is new, add it to `build.gradle` first and let that build finish. If you write the import first, the compiler can't find it, and you'll see an error before the build that would have fixed it.

## A new picture

JetStart doesn't watch image files. If you drop a PNG into `res/drawable`, nothing happens. Save any XML or Gradle file and the full build will pick the picture up.

## If everything gets a full build

Hot reload needs three things: the Kotlin compiler, `d8` from the Android build tools, and an Android SDK it can find. If one is missing, JetStart still works, but every save goes through Gradle. It says so when you run `jetstart dev`, followed by what it couldn't find:

```text
True hot reload unavailable - file changes will trigger full Gradle builds
```

The Kotlin compiler is the easiest one to miss, because Android Studio and Gradle bring their own copies. If you have it but JetStart can't find it, set `KOTLIN_HOME` to the folder it's in.
