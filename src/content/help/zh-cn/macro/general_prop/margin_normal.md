# MarginNormal 属性 (GeneralProp 对象)

指定自动换行的长度，以字节为单位。仅当 [`WrapMode`](wrap_mode) 属性为 eeWrapByChar 时使用。与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **标准行边距** 文本框相对应。

### \[JavaScript\]

```javascript
n = object.MarginNormal;
object.MarginNormal = n;
```

### \[VBScript\]

```vbscript
n = object.MarginNormal
object.MarginNormal = n
```

## 参数

`n`

指定边距，从 10 到 32767。如果值超出此范围，会出现错误。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.General.MarginNormal = 80;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
