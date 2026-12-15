# CheckFileChanged 属性 (FileProp 对象)

与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **被其他程序更改时** 下拉列表框相对应。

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

## 参数

`n`

指定下列值之一。

|     |     |
| --- | --- |
| 0 | **忽略** |
| 1 | **提示** |
| 2 | **自动重新载入** |
| 3 | **保持锁定** |

如果 `n` 不是上述值之一，会出现错误。

## 版本

支持 EmEditor 7.00 或之后的版本。
