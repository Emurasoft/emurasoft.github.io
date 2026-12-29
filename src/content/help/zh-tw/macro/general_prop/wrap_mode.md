# WrapMode 屬性 (GeneralProp 物件)

指定長行是否自動換行，以及換行的位置。與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **自動換行** 下拉清單方塊相對應。

### \[JavaScript\]

```javascript
nMode = object.WrapMode;
object.WrapMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = object.WrapMode
object.WrapMode = nMode
```

## 參數

`nMode`

從下列值中選擇。

|     |     |
| --- | --- |
| eeWrapNone | 不換行。 |
| eeWrapByChar | 按指定字元長度 (位元組數) 換行。字元長度能在 [**標準行邊界** 文字方塊](../../dlg/properties/general/index) 或 [**引用行邊界** 文字方塊](../../dlg/properties/general/index) 中指定。 |
| eeWrapByWindow | 按視窗寬度換行。如果視窗的大小被重新調整，換行的位置也會被調整。 |
| eeWrapByPage | 按列印的頁面寬度換行。 |

## 備註

如果 `nMode` 不是上述值之一，會出現錯誤。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.General.WrapMode = eeWrapByWindow;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
