# TextMode 屬性 (DisplayItem 物件)

指定文字使用項目的顏色、預設顏色，還是不使用自己的顏色。

### \[JavaScript\]

```javascript
nMode = item.TextMode;
item.TextMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = item.TextMode
item.TextMode = nMode
```

## 備注

nMode 參數會是下列值之一。

|     |     |
| --- | --- |
| 0 | 自訂 |
| 1 | 預設 |
| 2 | 透明 |

## 範例

### \[JavaScript\]

以下範例會讓選取的文字保留選取之前的顏色。

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorSelection ).TextMode = 2;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
