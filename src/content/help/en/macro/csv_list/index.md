# CsvList Collection

CsvList collection provides a collection of [`Csv` objects](../csv/index).

## Properties

| Property | Description |
| --- | --- |
| [`Count`](count) | Retrieves the number of Csv objects. |
| [`Item`](item) | Retrieves the [`Csv` object](../csv/index) of the specified index. |

## Methods

| Method | Description |
| --- | --- |
| [`Add`](add) | Adds a CSV format to the end of the list. |
| [`Insert`](insert) | Inserts a copy of a CSV format at the specified position of the list. |
| [`Remove`](remove) | Removes a CSV format from the list. |
| [`Reset`](reset) | Returns the list of CSV formats to the default. |

## Remarks

Changes made to the collection, including changes to the properties of its `Csv` objects, are saved only when the collection is assigned to the [`CsvList` property](../editor/csv_list) of the Editor object, for example `editor.CsvList = csvs;`.

## Examples

### \[JavaScript\]

```javascript
csvs = new Enumerator( editor.CsvList );
for( ; !csvs.atEnd(); csvs.moveNext() ){
item = csvs.item();
alert( item.Name );
}
```

### \[VBScript\]

```vbscript
For Each item In editor.CsvList
alert item.Name
Next
```

## Version

Supported on EmEditor Professional Version 19.4 or later.

```{toctree}
:hidden:
:maxdepth: 1
add
count
insert
item
remove
reset
```
