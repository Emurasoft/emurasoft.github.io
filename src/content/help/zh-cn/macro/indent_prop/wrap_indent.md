# WrapIndent 属性 (IndentProp 对象)

指定是否让自动换行后的部分从该行的缩进位置开始。与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **换行缩进** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.WrapIndent;
object.WrapIndent = b;
```

### \[VBScript\]

```vbscript
b = object.WrapIndent
object.WrapIndent = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Indent.WrapIndent = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
