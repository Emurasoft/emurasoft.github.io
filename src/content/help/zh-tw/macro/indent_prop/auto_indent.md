# AutoIndent 屬性 (IndentProp 物件)

指定新行是否以與上一行相同的縮排開始。與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **啟用自動縮排** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.AutoIndent;
object.AutoIndent = b;
```

### \[VBScript\]

```vbscript
b = object.AutoIndent
object.AutoIndent = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Indent.AutoIndent = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
