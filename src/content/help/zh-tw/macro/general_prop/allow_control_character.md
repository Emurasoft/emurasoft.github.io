# AllowControlCharacter 屬性 (GeneralProp 物件)

指定是否能以 Ctrl 加上字母鍵輸入控制字元，前提是該按鍵組合不是快速鍵。與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **允許插入控制字元** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.AllowControlCharacter;
object.AllowControlCharacter = b;
```

### \[VBScript\]

```vbscript
b = object.AllowControlCharacter
object.AllowControlCharacter = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.General.AllowControlCharacter = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
