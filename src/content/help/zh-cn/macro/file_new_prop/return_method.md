# ReturnMethod 属性 (FileNewProp 对象)

指定新文件的换行符。与 [**新建文件详细信息** 对话框](../../dlg/properties/file/new_details/index) 中的 **换行符** 下拉列表框相对应。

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
| eeCrAndLf | CR+LF |
| eeCrOnly | 仅 CR |
| eeLfOnly | 仅 LF |

如果 `n` 不是上述值之一，会出现错误。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileNew.ReturnMethod = eeLfOnly;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
