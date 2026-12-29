# Color 屬性 (HighlightItem 物件)

以下列其中一個數字指定醒目提示的顏色。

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

## 備註

值應為下列值之一。

|     |     |
| --- | --- |
| -1 | 無 |
| 0 到 9 | 醒目提示 (1) 到 醒目提示 (10) |
| 10 | 比較 - 變更的行 |
| 11 | 比較 - 變更的字元 |
| 12 | 比較 - 新增 |
| 13 | 比較 - 刪除 |
| 14 | 比較 - 空白 |

## 範例

### \[JavaScript\]

以下範例會將第一個醒目提示單字的顏色變更為「醒目提示 (2)」。

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).Color = 1;
	cfg.Save();
}
```

## 版本

支援 EmEditor 7.00 或之後的版本。
