# Color 属性 (HighlightItem 对象)

用下列数字之一指定高亮的颜色。

### \[JavaScript\]

```javascript
n = item.Color;
item.Color = n;
```

### \[VBScript\]

```vbscript
n = item.Color
item.Color = n
```

## 备注

该值应为下列值之一。

|     |     |
| --- | --- |
| -1 | 无 |
| 0 到 9 | 高亮 (1) 到 高亮 (10) |
| 10 | 比较 - 变更的行 |
| 11 | 比较 - 变更的字符 |
| 12 | 比较 - 新增 |
| 13 | 比较 - 删除 |
| 14 | 比较 - 空白 |

## 示例

### \[JavaScript\]

下面的示例将第一个高亮显示的单词的颜色更改为 **高亮 (2)**。

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).Color = 1;
	cfg.Save();
}
```

## 版本

支持 EmEditor 7.00 或之后的版本。
