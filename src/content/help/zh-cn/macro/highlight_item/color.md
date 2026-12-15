# Color 属性 (HighlightItem 对象)

指定对象的颜色。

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

## 版本

支持 EmEditor 7.00 或之后的版本。
