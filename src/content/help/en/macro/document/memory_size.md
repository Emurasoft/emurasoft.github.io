# MemorySize Property (Document Object)

Retrieves or sets the maximum memory size per large chunk for the document. The value is in bits: n means 2 to the power of n bytes, from 16 to 31. The default value can be specified in the **Memory Size** text box in the [**Advanced** page](../../dlg/customize/advanced/index) of the **Customize** dialog box. The property getter (n = document.MemorySize) always succeeds, however the setter (document.MemorySize = n) may throw an exception if the document is already using a higher memory size than the specified size.

### \[JavaScript\]

```javascript
n = document.MemorySize;
document.MemorySize = n;
```

### \[VBScript\]

```vbscript
n = document.MemorySize
document.MemorySize = n
```

## Examples

### \[JavaScript\]

The following example displays the size of a chunk of memory in bytes.

```javascript
alert( Math.pow( 2, document.MemorySize ) );
```

## Version

Supported on EmEditor Professional Version 17.8 or later.
