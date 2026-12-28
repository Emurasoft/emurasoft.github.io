# Csv Property (Document Object)

Retrieves the [`Csv` Object](../csv/index).

### \[JavaScript\]

```javascript
mycsv = document.Csv;
```

### \[VBScript\]

```vbscript
Set mycsv = document.Csv
```

## Examples

### \[JavaScript\]

The following example displays the name and the separator of the current CSV format.

```javascript
mycsv = document.Csv;
alert( mycsv.Name + ": " + mycsv.Delimiter );
```

## Version

Supported on EmEditor Professional Version 15.2 or later.
