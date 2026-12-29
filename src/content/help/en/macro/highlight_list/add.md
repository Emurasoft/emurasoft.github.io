# Add Method (HighlightList Collection)

Adds a word to highlight.

### \[JavaScript\]

```javascript
list.Add( sName, nColor, bWord, bRightSide, bRightAll, bCase, bInsideTag, bRegExp );
```

### \[VBScript\]

```vbscript
list.Add sName, nColor, bWord, bRightSide, bRightAll, bCase, bInsideTag, bRegExp
```

## Parameters

`sName`

Specifies the name of the item to add.

`nColor`

Specifies the color of the highlighted string. See the [Color property](../highlight_item/color) for the values.

`bWord`

Corresponds to the **Whole word only** check box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties.

`bRightSide`

Corresponds to the **Highlight right side** check box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties.

`bRightAll`

Corresponds to the **Highlight right all** check box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties.

`bCase`

Corresponds to the **Match case** check box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties.

`bInsideTag`

Corresponds to the **Inside tag only** check box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties.

`bRegExp`

Corresponds to the **Regular expression** check box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties.

## Examples

### \[JavaScript\]

The following example highlights the lines from "ERROR" to the end of the line.

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "ERROR", 1, true, false, true, true, false, false );
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
