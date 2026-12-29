# LineNumbersZeroBase 属性 (GeneralProp 对象)

指定是否让屏幕上的行号和列号从 0 开始。宏中的编号不会改变。与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **显示从0开始的行/列号** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.LineNumbersZeroBase;
object.LineNumbersZeroBase = b;
```

### \[VBScript\]

```vbscript
b = object.LineNumbersZeroBase
object.LineNumbersZeroBase = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.General.LineNumbersZeroBase = true;
cfg.Save();
```

## 版本

支持 EmEditor Professional 26.1 或更高的版本。
