# CharacterSpace 屬性 (DisplayProp 物件)

指定字元之間的間距，以像素為單位。與組態屬性中的 [**顯示** 頁面](../../dlg/properties/display/index) 上的 **字元間距** 文字方塊相對應。

### \[JavaScript\]

```javascript
n = object.CharacterSpace;
object.CharacterSpace = n;
```

### \[VBScript\]

```vbscript
n = object.CharacterSpace
object.CharacterSpace = n
```

## 備註

值可以是 0 到 30。如果值超出此範圍，會出現錯誤。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Display.CharacterSpace = 1;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
