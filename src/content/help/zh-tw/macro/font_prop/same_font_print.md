# SameFontPrint 屬性 (FontProp 物件)

指定是否在列印時也使用畫面上的字型。與自訂字型對話方塊中的 [**採用顯示字型作為印表機字型** 核取方塊](../../dlg/properties/font/index) 相對應。

### \[JavaScript\]

```javascript
b = object.SameFontPrint;
object.SameFontPrint = b;
```

### \[VBScript\]

```vbscript
b = object.SameFontPrint
object.SameFontPrint = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Font.SameFontPrint = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
