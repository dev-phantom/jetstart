---
slug: make-the-starter-app-yours
title: Four small edits to the starter app
description: Change a title, a grid, a card and a rule while the app is open on your phone.
---

`jetstart create` gives you a working notes app instead of an empty screen. You can write a note, search your notes and get tags added for you. Here are four edits to make while it runs.

## Get it running

```bash
npm install -g @jetstart/cli
jetstart create my-notes
cd my-notes
jetstart dev
```

Scan the QR code with the JetStart app. Your phone and computer need to be on the same Wi-Fi. When the notes screen opens, add two or three notes so you have something to look at.

## 1. Change the title

Open `NotesScreen.kt`. The first `Text` in the column is the header. Put your own words in it and save:

```kotlin
Text(
    text = "My notes",
    style = MaterialTheme.typography.displaySmall,
```

## 2. Change the grid

A little further down is the grid that holds your notes. Try one column:

```kotlin
LazyVerticalStaggeredGrid(
    columns = StaggeredGridCells.Fixed(1),
```

Then try `StaggeredGridCells.Adaptive(160.dp)`, which fits as many columns as the screen has room for. Turn your phone sideways to see it change.

## 3. Colour the cards

Find `NoteItem` in the same file and swap the container colour:

```kotlin
Card(
    colors = CardDefaults.cardColors(
        containerColor = MaterialTheme.colorScheme.primaryContainer
    ),
```

## 4. Add a tag of your own

Not everything has to be on screen. `TaggingEngine.kt` decides which tags a note gets. Add a rule above the `return`:

```kotlin
if (lowerContent.contains("buy") || lowerContent.contains("market")) {
    tags.add("shopping")
}
```

Save it, tap the add button and type "buy rice". The new tag appears under your note as you type.

Your notes were there through all of this, because they're in a database on the phone. A few other things do reset when you save. [This post explains which](/blogs/state-after-a-reload).
