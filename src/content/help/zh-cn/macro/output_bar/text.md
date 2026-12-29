# Text 属性 (OutputBar 对象)

在输出栏中检索整个文本。

### \[JavaScript\]

```javascript
str = OutputBar.Text;
```

### \[VBScript\]

```vbscript
str = OutputBar.Text
```

## 备注

如果尚未创建输出栏，则会发生错误。

## 示例

### \[JavaScript\]

下面的示例将输出栏的内容复制到新文档。

```javascript
str = OutputBar.Text;
editor.NewFile();
document.write( str );
```

## 版本

支持 EmEditor Professional v20.5 或之后的版本。
