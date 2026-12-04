# Item Property (CsvList Collection)

Retrieves the [**Csv** object](../csv/index) of the specified index.

## 

### \[JavaScript\]

```javascript
doc = editor.CsvList.Item( Index );
```

### \[VBScript\]

```vbscript
doc = editor.CsvList.Item( Index )
```

## Parameters

_Index_

Specifies the index of the Csv object as a one-based integer.

## Examples

### \[JavaScript\]

```javascript
alert( "Name for the first Csv object: " + editor.CsvList.Item(1).Name );
```

### \[VBScript\]

```vbscript
alert "Name for the first Csv object: " & editor.CsvList.Item(1).Name
```

## Version

Supported on EmEditor Professional Version 19.4 or later.
