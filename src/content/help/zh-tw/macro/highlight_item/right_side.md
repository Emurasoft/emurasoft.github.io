# RightSide 屬性 (HighlightItem 物件)

指定是否從單字一直醒目提示到行尾。與組態屬性中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index) 上的 **醒目提示單字及其右側文字** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = item.RightSide;
item.RightSide = b;
```

### \[VBScript\]

```vbscript
b = item.RightSide
item.RightSide = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態中第一個醒目提示單字的這項設定。

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).RightSide = true;
	cfg.Save();
}
```

## 版本

支援 EmEditor 7.00 或之後的版本。
