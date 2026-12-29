# HighlightItem Object

This object is one of the words to highlight. To get it, use the [`HighlightList` collection](../highlight_list/index).

## Properties

| Property | Description |
| --- | --- |
| [`Case`](case) | Specifies whether the word is highlighted only if the case matches. |
| [`Color`](color) | Specifies the color of the highlight. |
| [`InsideTag`](inside_tag) | Specifies whether the word is highlighted only inside a tag. |
| [`Name`](name) | Specifies the word to highlight. |
| [`RegExp`](reg_exp) | Specifies whether the word is a regular expression. |
| [`RightAll`](right_all) | Specifies whether the highlight continues from the word to the right edge of the window. |
| [`RightSide`](right_side) | Specifies whether the highlight continues from the word to the end of the line. |
| [`Word`](word) | Specifies whether the word is highlighted only if it is a whole word. |

## Examples

### \[JavaScript\]

The following example displays the words that the current configuration highlights.

```javascript
list = document.Config.Highlight.List;
str = "";
for( i = 1; i <= list.Count; i++ ) {
	str += list.Item( i ).Name + " ";
}
alert( str );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
case
color
inside_tag
name
reg_exp
right_all
right_side
word
```
