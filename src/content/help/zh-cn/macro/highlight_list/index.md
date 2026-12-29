# HighlightList 集合

HighlightList 集合提供 [HighlightItem 对象](../highlight_item/index) 的集合。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Count`](count) | 检索列表中的单词数。 |
| [`Item`](item) | 为指定索引检索 [HighlightItem 对象](../highlight_item/index)。 |

## 方法

| 方法 | 说明 |
| --- | --- |
| [`Add`](add) | 添加要高亮显示的单词。 |
| [`Remove`](remove) | 从列表中删除单词。 |

## 示例

### \[JavaScript\]

```javascript
list = new Enumerator( document.Config.Highlight.List );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.Name );
}
```

### \[VBScript\]

```vbscript
For Each item In document.Config.Highlight.List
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
