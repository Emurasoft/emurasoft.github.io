# QuoteCharacter 屬性 (GeneralProp 物件)

指定引用行開頭的字元。[**複製為引用文字** 命令](../../cmd/edit/edit_copy_prefix)也會使用此字元。與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **引用字元** 文字方塊相對應。

### \[JavaScript\]

```javascript
str = object.QuoteCharacter;
object.QuoteCharacter = str;
```

### \[VBScript\]

```vbscript
str = object.QuoteCharacter
object.QuoteCharacter = str
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.General.QuoteCharacter = ">";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
