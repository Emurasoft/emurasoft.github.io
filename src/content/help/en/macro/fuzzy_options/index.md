# FuzzyOptions Object

This object has the options of the fuzzy search. To get it, use [`editor.FuzzyOptions`](../editor/fuzzy_options). After you change the options, call the [`Save` method](save).

## Properties

| Property | Description |
| --- | --- |
| [`CharacterRanges`](character_ranges) | Retrieves or sets the [`CharacterRanges` collection](../character_ranges/index). |
| [`Flags`](flags) | Sets or retrieves flags. |
| [`MaxEditDistance`](max_edit_distance) | Sets or retrieves the maximum edit distance. |
| [`Percent`](percent) | Sets or retrieves the percent value of similarity. |

## Methods

| Method | Description |
| --- | --- |
| [`Load`](load) | Loads the fuzzy options from the app data folder. |
| [`Reset`](reset) | Resets the fuzzy options to default values. |
| [`Save`](save) | Saves the fuzzy options to the app data folder. |

## Examples

### \[JavaScript\]

The following example displays the fuzzy matching options that EmEditor uses.

```javascript
fz = editor.FuzzyOptions;
alert( fz.MaxEditDistance + ", " + fz.Percent + "%" );
```

## Version

Supported on EmEditor Professional Version 22.0 or later.

```{toctree}
:hidden:
:maxdepth: 1
character_ranges
flags
load
max_edit_distance
percent
reset
save
```
