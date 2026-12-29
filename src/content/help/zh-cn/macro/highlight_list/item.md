# Item 属性 (HighlightList 集合)

为指定索引检索 [HighlightItem 对象](../highlight_item/index)。

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 参数

`Index`

指定项目的索引为以 1 为基准的整数，或将项目的名称指定为字符串（不区分大小写）。

## 示例

### \[JavaScript\]

下面的示例显示 "TODO" 的颜色编号。

```javascript
alert( document.Config.Highlight.List.Item( "TODO" ).Color );
```

## 版本

支持 EmEditor 7.00 或之后的版本。
