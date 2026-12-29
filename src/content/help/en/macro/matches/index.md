# Matches Collection

Matches collection provides a collection of [Match objects](../match/index) for regular expression search results. The collection consists of the first item as the whole matched item (backreference 0), and submatches (backreferences 1, 2, 3, ...).

## Properties

| Property | Description |
| --- | --- |
| [`Count`](count) | Retrieves the number of the items: the whole match and each part in parentheses. |
| [`Item`](item) | Retrieves the Match object for the specified index. Item(0) returns the whole matched item (backreference 0), Item(1) returns backreference 1. |

## Examples

### \[JavaScript\]

The following example divides a date into its parts.

```javascript
re = editor.regex;
re.Pattern = "(\\d+)-(\\d+)-(\\d+)";
m = re.Find( "2026-01-31" );
alert( "Year: " + m.Item( 1 ).Value + "\r\nMonth: " + m.Item( 2 ).Value + "\r\nDay: " + m.Item( 3 ).Value );
```

## Version

Supported on EmEditor Professional Version 15.9 or later.

```{toctree}
:hidden:
:maxdepth: 1
count
item
```
