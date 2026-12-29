# OpenIME 属性 (GeneralProp 对象)

指定是否在启动 EmEditor 时打开输入法编辑器 (IME)。与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **运行输入法编辑器** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.OpenIME;
object.OpenIME = b;
```

### \[VBScript\]

```vbscript
b = object.OpenIME
object.OpenIME = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.General.OpenIME = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
