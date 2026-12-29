# ActiveString Property (Document Object)

Retrieves the active string where the mouse pointer is hovered.

### \[JavaScript\]

```javascript
document.ActiveString;
```

### \[VBScript\]

```vbscript
document.ActiveString
```

## Remarks

Use this property in a macro that EmEditor runs for an active string, such as a link. To assign a macro to an active string, use the [**Link** page](../../dlg/properties/link/index) of Configuration Properties.

## Examples

### \[JavaScript\]

The following example shows the length of the active string in a tooltip.

```javascript
str = document.ActiveString;
ShowTip( str.length + " characters", eeShowTipActiveString );
```

## Version

Supported on EmEditor Professional Version 16.9 or later.
