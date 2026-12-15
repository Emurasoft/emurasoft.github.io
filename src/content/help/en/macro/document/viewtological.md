# ViewToLogical Method (Document Object)

Converts the display coordinates of a specified position to the logical coordinates, and retrieves the position in the [`Point` object](../point/index).

### \[JavaScript\]

```javascript
point = document.ViewToLogical( x, y );
```

### \[VBScript\]

```vbscript
Set point = document.ViewToLogical( x, y )
```

## Parameters

`x`

Specifies the one-based horizontal (character) position.

`y`

Specifies the one-based vertical (line) position.

## Examples

### \[JavaScript\]

```javascript
point = document.ViewToLogical( 10, 1 );
x = point.x;
y = point.y;
```

### \[VBScript\]

```vbscript
Set point = document.ViewToLogical( 10, 1 )
x = point.x
y = point.y
```

## Version

Supported on EmEditor Professional Version 17.0 or later.
