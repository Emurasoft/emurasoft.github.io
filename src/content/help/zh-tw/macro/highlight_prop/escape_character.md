# EscapeCharacter 屬性 (HighlightProp 物件)

指定逸出字元，字串內位於此字元後面的引號會視為一般字元。與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **引號內的字串** 群組方塊 \- **逸出字元** 文字方塊相對應。

### \[JavaScript\]

```javascript
str = object.EscapeCharacter;
object.EscapeCharacter = str;
```

### \[VBScript\]

```vbscript
str = object.EscapeCharacter
object.EscapeCharacter = str
```

## 備註

只會使用字串的第一個字元。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Highlight.EscapeCharacter = "\\";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
