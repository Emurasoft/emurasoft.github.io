# IgnoreAfter 屬性 (IndentProp 物件)

指定規則運算式。在符合此規則運算式的行之後，縮排不會自動變更。與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **忽略規則運算式後的內容** 文字方塊相對應。

### \[JavaScript\]

```javascript
s = object.IgnoreAfter;
object.IgnoreAfter = s;
```

### \[VBScript\]

```vbscript
s = object.IgnoreAfter
object.IgnoreAfter = s
```

## 備註

字串最多可以有 511 個字元。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Indent.IgnoreAfter = "^\\s*//";
cfg.Save();
```

## 版本

支援 EmEditor 9.00 或之後的版本。
