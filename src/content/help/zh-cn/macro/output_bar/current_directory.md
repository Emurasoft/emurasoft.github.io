# CurrentDirectory 属性 (OutputBar 对象)

为输出栏设置当前目录。如果文本包含只能从当前目录跳转的相对路径，则需要此信息。

### \[JavaScript\]

```javascript
OutputBar.CurrentDirectory = szCurrDir;
```

### \[VBScript\]

```vbscript
OutputBar.CurrentDirectory = szCurrDir
```

## 示例

### \[JavaScript\]

下面的示例列出包含 "apple" 的行。在输出栏中双击某一行，即可转到文件中的相应行。由于文件名不包含文件夹，因此宏指定了文档所在的文件夹。

```javascript
OutputBar.Clear();
OutputBar.Visible = true;
OutputBar.CurrentDirectory = document.Path;
for( y = 1; y <= document.GetLines(); y++ ) {
	if( document.GetLine( y ).indexOf( "apple" ) != -1 ) {
		OutputBar.writeln( document.Name + "(" + y + ")" );
	}
}
```

## 版本

支持 EmEditor 7.00 或之后的版本。
