# Add 方法 (HighlightList 集合)

新增要醒目提示的單字。

### \[JavaScript\]

```javascript
list.Add( sName, nColor, bWord, bRightSide, bRightAll, bCase, bInsideTag, bRegExp );
```

### \[VBScript\]

```vbscript
list.Add sName, nColor, bWord, bRightSide, bRightAll, bCase, bInsideTag, bRegExp
```

## 參數

`sName`

指定要新增的項目名稱。

`nColor`

指定被醒目提示的字串的顏色。有關值，請參閱 [Color 屬性](../highlight_item/color)。

`bWord`

與組態屬性中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index) 上的 **全字拼寫須相符** 核取方塊相對應。

`bRightSide`

與組態屬性中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index) 上的 **醒目提示單字及其右側文字** 核取方塊相對應。

`bRightAll`

與組態屬性中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index) 上的 **醒目提示單字及其右側區域** 核取方塊相對應。

`bCase`

與組態屬性中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index) 上的 **大小寫須相符** 核取方塊相對應。

`bInsideTag`

與組態屬性中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index) 上的 **僅限標籤內** 核取方塊相對應。

`bRegExp`

與組態屬性中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index) 上的 **規則運算式** 核取方塊相對應。

## 範例

### \[JavaScript\]

以下範例會醒目提示從「ERROR」到行尾的文字。

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "ERROR", 1, true, false, true, true, false, false );
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
