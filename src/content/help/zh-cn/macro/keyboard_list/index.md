# KeyboardList 集合

KeyboardList 集合提供了 [KeyboardItem 对象](../keyboard_item/index) 的集合。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Count`](count) | 检索快捷键的数量。 |
| [`Item`](item) | 为指定索引检索 [KeyboardItem 对象](../keyboard_item/index)。 |

## 方法

| 方法 | 说明 |
| --- | --- |
| [`Add`](add) | 添加快捷键。 |
| [`Remove`](remove) | 删除快捷键。 |

## 示例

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

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
add
count
item
remove
```
