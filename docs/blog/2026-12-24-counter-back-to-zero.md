---
slug: state-after-a-reload
title: Why your counter goes back to zero after a reload
description: What a hot reload keeps, what it resets, and where to put the things you want to keep.
---

You tap a counter up to 7, change a colour and save. The colour updates and the counter says 0. Nothing is broken. It comes down to where the 7 was stored.

## What happens to the screen

After JetStart loads your new code, it has to make Compose draw everything again. Every project made with `jetstart create` has this in `MainActivity.kt`:

```kotlin
val reloadVersion by HotReload.reloadVersion.collectAsState()

key(reloadVersion) {
    AppContent()
}
```

Each reload adds one to `reloadVersion`. When a `key` changes, Compose treats what's inside as new content. It drops the old version of the screen and builds it again with your new code.

Values held by `remember` belong to that old version, so they go with it:

```kotlin
@Composable
fun Counter() {
    var taps by remember { mutableIntStateOf(0) } // starts again at 0
    Button(onClick = { taps++ }) { Text("Taps: $taps") }
}
```

## What stays

The app itself never restarts, so anything stored outside the composition is untouched. A `ViewModel` is the usual place:

```kotlin
class CounterViewModel : ViewModel() {
    var taps by mutableIntStateOf(0)
}

@Composable
fun Counter(vm: CounterViewModel = viewModel()) {
    Button(onClick = { vm.taps++ }) { Text("Taps: ${vm.taps}") }
}
```

Now you can restyle the button all afternoon and keep your 7.

| Where it's stored | After a hot reload |
| --- | --- |
| `remember` | Starts again |
| A `ViewModel` | Kept |
| A database, such as Room | Kept |
| Anything in memory, after a full Gradle build | Starts again, because the app is reinstalled |

## Try it in the starter app

The notes app you get from `jetstart create` has both kinds. Type something in the search box and save a change to `NotesScreen.kt`: your search is still there, because `NotesViewModel` holds it. Now open the New Note dialog and save again. The dialog closes, because `showAddDialog` is a `remember` value.

If you're working on a dialog, set its value to `true` in the code while you style it. It will open again after every save. Set it back when you're done.
