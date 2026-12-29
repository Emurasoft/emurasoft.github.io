# UnIndent Method (Selection Object)

Removes indents from the selected text by the specified number of
indentation levels.

### \[JavaScript\]

```javascript
document.selection.UnIndent( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.UnIndent [ nCount ]
```

## Parameters

`nCount`

Optional. Specifies the number of indentation
levels. The default is 1. If
negative, the method acts like the [**Indent** Method](selection_indent). If 0, the method acts like 1.

## Examples

### \[JavaScript\]

The following example removes one level of indentation from the whole document.

```javascript
document.selection.SelectAll();
document.selection.UnIndent();
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
