# BackMode 屬性 (DisplayItem 物件)

指定背景使用項目的顏色、預設顏色，還是不使用顏色。

### \[JavaScript\]

```javascript
nMode = item.BackMode;
item.BackMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = item.BackMode
item.BackMode = nMode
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

以下範例會將註解的背景設定為透明。

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorComment ).BackMode = 2;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
