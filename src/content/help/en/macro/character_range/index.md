# CharacterRange Object

This object is one of the ranges of characters, or one of the strings, in the options of the fuzzy search. To get it, use the [`CharacterRanges` collection](../character_ranges/index).

## Properties

| Property | Description |
| --- | --- |
| [`CharRange`](char_range) | Specifies whether the object is a character range (true) or a string (false). |
| [`Enabled`](enabled) | Specifies whether the fuzzy search uses this item. |
| [`Find`](find) | Specifies the string to search for if the object is a string. |
| [`Max`](max) | Specifies the maximum character of the object. |
| [`Min`](min) | Specifies the minimum character of the object. |
| [`Properties`](properties) | Specifies a string representing Unicode Script and/or Unicode General Category properties of the object. |
| [`TreatAs`](treat_as) | Specifies the string to substitute for the specified range. If an empty string is specified, the specified range will be ignored when used for fuzzy matching. |

## Examples

### \[JavaScript\]

The following example displays the first item of the fuzzy options.

```javascript
ranges = editor.FuzzyOptions.CharacterRanges;
if( ranges.Count > 0 ) {
	item = ranges.Item( 0 );
	if( item.CharRange ) {
		alert( item.Min + "-" + item.Max + " " + item.Properties + " = " + item.TreatAs );
	}
	else {
		alert( item.Find + " = " + item.TreatAs );
	}
}
```

## Version

Supported on EmEditor Professional Version 22.0 or later.

```{toctree}
:hidden:
:maxdepth: 1
char_range
enabled
find
max
min
properties
treat_as
```
