# Item Property (HighlightList Collection)

Retrieves the [HighlightItem object](../highlight_item/index) for the specified index.

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## Parameters

`Index`

Specifies the index of the item as a one-based integer, or the name of the item as a string (not case-sensitive).

## Examples

### \[JavaScript\]

The following example displays the number of the color of "TODO".

```javascript
alert( document.Config.Highlight.List.Item( "TODO" ).Color );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
