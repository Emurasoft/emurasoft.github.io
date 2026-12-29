# Match Object

This object is a string that matched a regular expression. To get it, use the [`Matches` collection](../matches/index), which the [`Find` method](../regex/find) of the `Regex` object returns. See also [Collect or Change Matched Strings (Tutorial)](../tutorial/tutorial_matches).

## Properties

| Property | Description |
| --- | --- |
| [`FirstIndex`](first_index) | A read-only value that contains the zero-based position within the original string where the match occurred. |
| [`Length`](length) | A read-only value that contains the total length of the matched string. |
| [`Value`](value) | A read-only value that contains the matched value or text. |

## Examples

### \[JavaScript\]

The following example displays the first number of the document, and its position in the text.

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.Text );
if( m ) {
	alert( m.Item( 0 ).Value + ", " + m.Item( 0 ).FirstIndex );
}
```

## Version

Supported on EmEditor Professional Version 15.9 or later.

```{toctree}
:hidden:
:maxdepth: 1
first_index
length
value
```
