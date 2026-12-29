# Indent Method (Selection Object)

Indents the selected lines by the specified number of indentation
levels.

### \[JavaScript\]

```javascript
document.selection.Indent( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.Indent [ nCount ]
```

## Parameters

`nCount`

Optional. Specifies the number of indentation levels. The default is 1. If
negative, the method acts like the [**UnIndent** Method](selection_unindent). If 0, the method acts like 1.

## Examples

### \[JavaScript\]

The following example indents the whole document.

```javascript
document.selection.SelectAll();
document.selection.Indent();
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
