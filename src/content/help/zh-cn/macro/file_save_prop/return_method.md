# ReturnMethod 属性 (FileSaveProp 对象)

与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **换行方式** 下拉列表框相对应。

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

## 参数

`n`

指定下列值之一。

|     |     |
| --- | --- |
| 0 | 无更改（保留每行的换行符） |
| 1 | CR+LF |
| 2 | 仅 CR |
| 3 | 仅 LF |

如果 `n` 不是上述值之一，会出现错误。请注意，这些值与 eeCrAndLf、eeCrOnly 和 eeLfOnly 常数不同。

## 版本

支持 EmEditor 7.00 或之后的版本。
