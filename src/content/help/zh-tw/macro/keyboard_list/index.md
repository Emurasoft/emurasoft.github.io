# KeyboardList 集合

KeyboardList 集合提供了 [KeyboardItem 對象](../keyboard_item/index) 的集合。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Count`](count) | 檢索項目總數。 |
| [`Item`](item) | 為指定索引檢索 [KeyboardItem 對象](../keyboard_item/index)。 |

## 方法

| 方法 | 說明 |
| --- | --- |
| [`Add`](add) | 新增一個項目。 |
| [`Remove`](remove) | 刪除一個項目。 |

## 範例

### \[JavaScript\]

```javascript
list = new Enumerator( document.Config.Keyboard.List );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.Key );
}
```

### \[VBScript\]

```vbscript
For Each item In document.Config.Keyboard.List
alert item.Key
Next
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
add
count
item
remove
```
