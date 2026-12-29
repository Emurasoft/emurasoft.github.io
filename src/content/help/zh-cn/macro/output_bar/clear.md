# Clear 方法 (OutputBar 对象)

清除输出栏的内容。

### \[JavaScript\]

```javascript
OutputBar.Clear();
```

### \[VBScript\]

```vbscript
OutputBar.Clear
```

## 示例

### \[JavaScript\]

下面的示例删除旧的内容，并显示新的结果。

```javascript
OutputBar.Clear();
OutputBar.Visible = true;
OutputBar.writeln( document.GetLines() + " lines" );
```

## 版本

支持 EmEditor 7.00 或之后的版本。
