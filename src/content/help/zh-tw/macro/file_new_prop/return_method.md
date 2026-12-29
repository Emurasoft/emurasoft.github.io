# ReturnMethod 屬性 (FileNewProp 物件)

指定新檔案的換行字元。與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **換行字元** 下拉清單方塊相對應。

### \[JavaScript\]

```javascript
n = object.ReturnMethod;
object.ReturnMethod = n;
```

### \[VBScript\]

```vbscript
n = object.ReturnMethod
object.ReturnMethod = n
```

## 參數

`n`

指定下列值之一。

|     |     |
| --- | --- |
| eeCrAndLf | CR+LF |
| eeCrOnly | 僅 CR |
| eeLfOnly | 僅 LF |

如果 `n` 不是上述值之一，會出現錯誤。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileNew.ReturnMethod = eeLfOnly;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
