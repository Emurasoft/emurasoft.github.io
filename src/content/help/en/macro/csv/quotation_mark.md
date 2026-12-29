# QuotationMark Property (Csv Object)

Retrieves or sets the quotation mark for the current Csv object. The value must be a single character.

### \[JavaScript\]

```javascript
ch = object.QuotationMark;
object.QuotationMark = ch;
```

### \[VBScript\]

```vbscript
ch = object.QuotationMark
object.QuotationMark = ch
```

## Examples

### \[JavaScript\]

The following example displays the quotation mark of the first CSV format.

```javascript
alert( editor.CsvList.Item( 1 ).QuotationMark );
```

## Version

Supported on EmEditor Professional Version 20.1 or later.
