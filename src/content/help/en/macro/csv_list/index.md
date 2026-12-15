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
| [`Add`](add) | Adds an item. |
| [`Insert`](insert) | Inserts an item. |
| [`Remove`](remove) | Removes an item. |
| [`Reset`](reset) | Resets the collection. |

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
