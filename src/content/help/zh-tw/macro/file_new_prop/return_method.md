# ReturnMethod 屬性 (FileNewProp 對象)

與 [**新增檔案詳細信息** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **換行方式** 下拉清單方塊相對應。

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

## 版本

支持 EmEditor 7.00 或之後的版本。
