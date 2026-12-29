# Style 屬性 (DisplayItem 物件)

指定文字的樣式，例如粗體或底線。

### \[JavaScript\]

```javascript
n = item.Style;
item.Style = n;
```

### \[VBScript\]

```vbscript
n = item.Style
item.Style = n
```

## 備注

nStyle 參數會是下列值之一。

|     |     |
| --- | --- |
| 0 | 標準 |
| 1 | 底線 |
| 2 | 粗體 |
| 3 | 斜體 |
| 4 | 波浪線 |
| 5 | 虛線 |
| 6 | 粗線 |

## 範例

### \[JavaScript\]

以下範例會為 URL 加上底線。

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorURL ).Style = 1;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
