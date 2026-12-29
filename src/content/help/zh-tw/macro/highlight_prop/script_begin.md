# ScriptBegin 屬性 (HighlightProp 物件)

指定文件中指令碼開頭的字串。與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **指令碼** 群組方塊 \- **開始** 文字方塊相對應。

### \[JavaScript\]

```javascript
str = object.ScriptBegin;
object.ScriptBegin = str;
```

### \[VBScript\]

```vbscript
str = object.ScriptBegin
object.ScriptBegin = str
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Highlight.ScriptBegin = "<%";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
