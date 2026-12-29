# scrollBy Method (Window Object)

Scrolls the window by the specified relative amount.

### \[JavaScript\]

```javascript
scrollBy( dx, dy );
```

### \[VBScript\]

```vbscript
scrollBy dx, dy
```

## Parameters

`dx`

Specifies a horizontal amount to scroll in columns.

`dy`

Specifies a vertical amount to scroll in lines.

## Remarks

An error occurs if the Window object is not the EmEditor window.

## Examples

### \[JavaScript\]

The following example scrolls 10 lines down. The cursor does not move.

```javascript
scrollBy( 0, 10 );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
