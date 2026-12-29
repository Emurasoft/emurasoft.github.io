# LineColumnMode 屬性 (GeneralProp 物件)

指定顯示行號和欄號時的計算方式。與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **行和欄顯示為** 下拉清單方塊相對應。

### \[JavaScript\]

```javascript
nMode = object.LineColumnMode;
object.LineColumnMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = object.LineColumnMode
object.LineColumnMode = nMode
```

## 參數

`nMode`

從下列值中選擇。

|     |     |
| --- | --- |
| eeLineColumnView | 行號和欄位置會以被顯示的方式計數。如果換行，那麼被換行的位置也會被計算在內。欄的位置會在換行處被還原為 1。一個全形的字元計為 2 欄。這是如同文字處理器一樣的顯示方式。 |
| eeLineColumnLogicalA | 用真正的邏輯行號來計算行號和欄位置。行號與欄位置不取決於換行方式。一個全形字元被計為 2 欄。一個 Tab 字元被計為 1 個字元。 |
| eeLineColumnLogicalW | 用真正的邏輯行號來計算行號和欄位置。行號與欄位置不取決於換行方式。一個全形字元被計為 1 欄。一個 Tab 字元被計為 1 個字元。 |
| eeLineColumnTabA | 用真正的邏輯行號來計算行號和欄位置。行號與欄位置不取決於換行方式。一個全形字元被計為 2 欄。當計數一個 Tab 字元時，就當它是用空格代替的。 |

## 備註

如果 `nMode` 不是上述值之一，會出現錯誤。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.General.LineColumnMode = eeLineColumnLogicalW;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
