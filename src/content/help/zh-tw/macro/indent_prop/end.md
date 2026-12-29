# End 屬性 (IndentProp 物件)

指定讓該行減少縮排的字元。與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **結束縮排** 文字方塊相對應。

### \[JavaScript\]

```javascript
s = object.End;
object.End = s;
```

### \[VBScript\]

```vbscript
s = object.End
object.End = s
```

## 備註

值取決於 [RegExp](reg_exp) 屬性。如果 RegExp 為 `false`，只會使用字串的第一個字元。如果 RegExp 為 `true`，整個字串會被當作規則運算式使用，最多 511 個字元。請在設定此屬性之前設定 RegExp 屬性。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Indent.End = "}";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
