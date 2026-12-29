# CheckFileChanged 屬性 (FileProp 物件)

指定其他程式變更已開啟的檔案時，EmEditor 要執行的動作。與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **被其他程式變更時** 下拉清單方塊相對應。

### \[JavaScript\]

```javascript
n = object.CheckFileChanged;
object.CheckFileChanged = n;
```

### \[VBScript\]

```vbscript
n = object.CheckFileChanged
object.CheckFileChanged = n
```

## 參數

`n`

指定下列值之一。

|     |     |
| --- | --- |
| 0 | **忽略** |
| 1 | **提示** |
| 2 | **自動重新載入** |
| 3 | **保持鎖定** |

如果 `n` 不是上述值之一，會出現錯誤。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.File.CheckFileChanged = 2;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
