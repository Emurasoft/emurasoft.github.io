# CheckFileChanged 屬性 (FileProp 對象)

與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **被其它程式變更時** 下拉清單方塊相對應。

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

## 版本

支援 EmEditor 7.00 或之後的版本。
