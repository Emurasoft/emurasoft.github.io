# ReturnMethod 屬性 (FileSaveProp 對象)

與 [**儲存詳細信息** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **換行方式** 下拉清單方塊相對應。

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
| 0 | 不變更 (保留每一行的換行字元) |
| 1 | CR+LF |
| 2 | 僅 CR |
| 3 | 僅 LF |

如果 `n` 不是上述值之一，會出現錯誤。請注意，這些值與 eeCrAndLf、eeCrOnly 和 eeLfOnly 常數不同。

## 版本

支持 EmEditor 7.00 或之後的版本。
