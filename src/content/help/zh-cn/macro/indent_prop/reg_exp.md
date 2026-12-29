# RegExp 属性 (IndentProp 对象)

指定是否将 [`Begin`](begin)、[`End`](end) 和 [`EndOfStatement`](end_of_statement) 属性视为正则表达式。与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **使用正则表达式** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.RegExp;
object.RegExp = b;
```

### \[VBScript\]

```vbscript
b = object.RegExp
object.RegExp = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Indent.RegExp = false;
cfg.Save();
```

## 版本

支持 EmEditor 9.00 或之后的版本。
