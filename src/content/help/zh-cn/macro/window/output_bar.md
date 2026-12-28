# OutputBar 属性 (Window 对象)

返回 [OutputBar 对象](../output_bar/index)。

### \[JavaScript\]

```javascript
outbar = OutputBar;
```

### \[VBScript\]

```vbscript
Set outbar = OutputBar
```

## 示例

### \[JavaScript\]

下面的示例显示输出栏，并在其中写入一行。

```javascript
OutputBar.Visible = true;
OutputBar.writeln( document.FullName );
```

## 版本

支持 EmEditor 7.00 或之后的版本。
