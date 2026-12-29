# Point Object

This object is a position in a document. The [`LogicalToView`](../document/logicaltoview), [`SerialToLogical`](../document/serialtological), and [`ViewToLogical`](../document/viewtological) methods return it.

## Properties

| Property | Description |
| --- | --- |
| [`x`](x) | Represents the one-based horizontal (or character) position of the Point object. |
| [`y`](y) | Represents the one-based vertical (or line) position of the Point object. |

## Examples

### \[JavaScript\]

The following example displays the position of the 10th character of the document.

```javascript
pt = document.SerialToLogical( 10 );
alert( "Line " + pt.y + ", character " + pt.x );
```

## Version

Supported on EmEditor Professional Version 17.0 or later.

```{toctree}
:hidden:
:maxdepth: 1
x
y
```
