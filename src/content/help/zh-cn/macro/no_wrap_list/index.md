# NoWrapList 集合

NoWrapList 集合提供一个集合的 [NoWrapItem 对象](../no_wrap_item/index)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Count`](count) | 检索列表中的单词数。 |
| [`Item`](item) | 为指定索引检索 [NoWrapItem 对象](../no_wrap_item/index)。 |

## 方法

| 方法 | 说明 |
| --- | --- |
| [`Add`](add) | 添加不在行末断开的单词。 |
| [`Remove`](remove) | 从列表中删除单词。 |

## 示例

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

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
add
count
item
remove
```
