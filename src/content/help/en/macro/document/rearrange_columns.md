# RearrangeColumns Method (Document Object)

Rearranges CSV columns.

### \[JavaScript\]

```javascript
document.RearrangeColumns( strColumns );
```

### \[VBScript\]

```vbscript
document.RearrangeColumns strColumns
```

## Parameters

`strColumns`

Specifies a string indicating the order of columns to be rearranged. For instance, "1, 3, 5" indicates the result will include the first, third, and fifth columns of the original CSV document.

## Examples

### \[JavaScript\]

The following example moves column 3 to the first column.

```javascript
document.RearrangeColumns( "3,1,2" );
```

## Version

Supported on EmEditor Professional Version 22.1 or later.
