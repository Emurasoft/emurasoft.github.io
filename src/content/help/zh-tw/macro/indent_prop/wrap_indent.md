# WrapIndent 屬性 (IndentProp 物件)

指定一行自動換行後的部分是否從該行的縮排位置開始。與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **換行縮排** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.WrapIndent;
object.WrapIndent = b;
```

### \[VBScript\]

```vbscript
b = object.WrapIndent
object.WrapIndent = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Indent.WrapIndent = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
