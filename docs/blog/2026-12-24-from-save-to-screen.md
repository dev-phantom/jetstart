---
slug: from-save-to-screen
title: What happens between saving a file and seeing it on your phone
description: The steps a Kotlin file goes through to reach an app that is already running.
---

Android won't let you replace a class once an app has loaded it. JetStart changes a running app anyway. This is how, in the order it happens.

## 1. The save is noticed

`jetstart dev` watches your project's `.kt`, `.xml` and Gradle files. It waits 300 milliseconds after the last change before doing anything, so "save all" counts as one change instead of ten.

If only Kotlin files changed, it hot reloads. Otherwise it runs a normal Gradle build.

## 2. One file is compiled

A Gradle build looks at the whole project. JetStart runs the Kotlin compiler on the file you saved, with the Compose plugin switched on. To know about the rest of your code, it uses the classes from your last full build and the libraries Gradle has already downloaded.

That's why the first build matters. It takes as long as any Gradle build, and every reload after it depends on what it left behind.

## 3. The result becomes DEX

Android doesn't run the compiler's `.class` files directly. A tool from the Android SDK called `d8` turns them into DEX, the format Android does run. JetStart sends that to your phone over the Wi-Fi connection you opened with the QR code.

## 4. The app switches to the new code

This is the part that gets around Android's rule. When JetStart builds your debug app, it adds a check to the start of your methods. Written as Kotlin, it would look something like this:

```kotlin
fun total(items: List<Item>): Int {
    val change = `$change`
    if (change != null) return change.dispatch("total", this, items) as Int

    // your original code
}
```

At first `$change` is empty and your original code runs. When a reload arrives, the app loads the new class next to the old one and fills in `$change`. From then on, calls to the old method are passed to the new one. The old class was never replaced. It just forwards its calls.

If that sounds familiar, Android Studio's old Instant Run worked in a similar way.

## 5. Compose draws it

New code doesn't show until something calls it, so JetStart tells Compose to build the screen again. [What that resets, and what it keeps](/blogs/state-after-a-reload), has its own post.

## Where the time goes

Mostly into step 2. The Kotlin compiler starts from cold for each reload, so a faster computer and a smaller file both help. The terminal prints how long compiling and DEX took after every save. If one file is always slow, try splitting it.
