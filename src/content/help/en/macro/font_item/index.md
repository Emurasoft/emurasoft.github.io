# FontItem Object

This object is the font of one of the font categories, such as Japanese. To get it, use the [`FontList` collection](../font_list/index).

## Properties

| Property | Description |
| --- | --- |
| [`Bold`](bold) | Specifies whether the font is bold. |
| [`Italic`](italic) | Specifies whether the font is italic. |
| [`Name`](name) | Specifies the name of the font, such as "Consolas". |
| [`Script`](script) | Specifies the character set of the font. |
| [`Size`](size) | Specifies the size of the font in points. Half points, such as 10.5, are allowed. |

## Examples

### \[JavaScript\]

The following example displays the name and the size of the normal font of the current configuration.

```javascript
ft = document.Config.Font.DisplayList.Item( eeFontNormal );
alert( ft.Name + ", " + ft.Size );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
bold
italic
name
script
size
```
