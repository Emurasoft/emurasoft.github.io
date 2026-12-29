# AllowControlCharacter 属性 (GeneralProp 对象)

指定是否允许用 Ctrl 加字母键输入控制字符（仅限未用作快捷键的组合键）。与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **允许插入控制字符** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.AllowControlCharacter;
object.AllowControlCharacter = b;
```

### \[VBScript\]

```vbscript
b = object.AllowControlCharacter
object.AllowControlCharacter = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.General.AllowControlCharacter = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
