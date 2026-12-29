# CheckFileChanged 属性 (FileProp 对象)

指定其他程序更改了已打开的文件时 EmEditor 的处理方式。与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **被其他程序更改时** 下拉列表框相对应。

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

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.File.CheckFileChanged = 2;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
