# WrapMode 属性 (GeneralProp 对象)

指定长行是否自动换行，以及在何处换行。与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **自动换行** 下拉列表框相对应。

### \[JavaScript\]

```javascript
nMode = object.WrapMode;
object.WrapMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = object.WrapMode
object.WrapMode = nMode
```

## 参数

`nMode`

从下列值中选择。

|     |     |
| --- | --- |
| eeWrapNone | 不换行。 |
| eeWrapByChar | 按指定字符长度（字节数）换行。字符长度能在 [**标准行边距** 文本框](../../dlg/properties/general/index) 或 [**引用行边距** 文本框](../../dlg/properties/general/index) 中指定。 |
| eeWrapByWindow | 按窗口宽度换行。如果窗口的大小被重新调整，换行的位置也会被调整。 |
| eeWrapByPage | 按打印的页面宽度换行。 |

## 备注

如果 `nMode` 不是上述值之一，会出现错误。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.General.WrapMode = eeWrapByWindow;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
