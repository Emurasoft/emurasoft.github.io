# NoWrapList 集合

NoWrapList 集合提供一個集合的 [NoWrapItem 物件](../no_wrap_item/index)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Count`](count) | 檢索清單中的單字數。 |
| [`Item`](item) | 為指定索引檢索 [NoWrapItem 物件](../no_wrap_item/index)。 |

## 方法

| 方法 | 說明 |
| --- | --- |
| [`Add`](add) | 新增不在行尾拆開的單字。 |
| [`Remove`](remove) | 從清單中移除單字。 |

## 範例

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
