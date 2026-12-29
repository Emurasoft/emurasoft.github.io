# DrawSeparatingLines 屬性 (PrintProp 物件)

指定是否以線條分隔頁首、頁尾和文字。與組態屬性中 [**列印** 頁面](../../dlg/properties/print/index) 上的 **繪製分隔線** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.DrawSeparatingLines;
object.DrawSeparatingLines = b;
```

### \[VBScript\]

```vbscript
b = object.DrawSeparatingLines
object.DrawSeparatingLines = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Print.DrawSeparatingLines = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
