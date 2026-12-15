# InsertDate Method (Selection Object)

Inserts the current time and date.

### \[JavaScript\]

```javascript
document.selection.InsertDate( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.InsertDate nFlags
```

## Parameters

`nFlags`

Specifies a combination of the following values:

|     |     |
| --- | --- |
| eeDateTimeDate | Specifies the time followed by a space and then by the date. |
| eeDateDateTime | Specifies the date followed by a space and then by the time. |

## Remarks

The formats used for the time and date can be configured in the [**Format** page](../../dlg/customize/format/index) of the Customize dialog box. If the **Use system format** check box is set, the formats configured in Windows are used.

## Version

Supported on EmEditor Professional Version 4.00 or later.
