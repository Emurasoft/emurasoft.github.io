# NoWrapList Collection

NoWrapList collection provides a collection of [NoWrapItem objects](../no_wrap_item/index).

## Properties

| Property | Description |
| --- | --- |
| [`Count`](count) | Retrieves the number of the words in the list. |
| [`Item`](item) | Retrieves the [NoWrapItem object](../no_wrap_item/index) for the specified index. |

## Methods

| Method | Description |
| --- | --- |
| [`Add`](add) | Adds a word that is not divided at the end of a line. |
| [`Remove`](remove) | Removes a word from the list. |

## Examples

### \[JavaScript\]

```javascript
list = new Enumerator( document.Config.NoWrap.List );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.Name );
}
```

### \[VBScript\]

```vbscript
For Each item In document.Config.NoWrap.List
alert item.Name
Next
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
add
count
item
remove
```
