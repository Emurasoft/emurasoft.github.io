# Interval 屬性 (AutoSaveProp 物件)

指定自動儲存文件的間隔，以分鐘為單位。與組態屬性中 [**自動儲存** 頁面](../../dlg/properties/autosave/index) 上的 **分鐘** 文字方塊對應。

### \[JavaScript\]

```javascript
n = object.Interval;
object.Interval = n;
```

### \[VBScript\]

```vbscript
n = object.Interval
object.Interval = n
```

## 參數

`n`

指定間隔 (分鐘)。如果為 0，則每 3 秒儲存一次文件。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.AutoSave.Interval = 10;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
