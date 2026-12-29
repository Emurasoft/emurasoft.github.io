# 在不打开文件的情况下读取和写入 (教程) {{win}}

宏可以使用未在 EmEditor 中打开的文件，例如读取单词列表或写入日志。这些宏使用 Windows 的对象，因此需要 JScript 引擎。

## 读取文件

下面的宏在光标处插入 UTF-8 文件的文本：

```javascript
#language = "JScript"
function readFile( strPath ) {
	stream = new ActiveXObject( "ADODB.Stream" );
	stream.Type = 2;
	stream.Charset = "utf-8";
	stream.Open();
	stream.LoadFromFile( strPath );
	str = stream.ReadText();
	stream.Close();
	return str;
}
document.write( readFile( "C:\\Test\\file.txt" ) );
```

如果使用其他编码，请将 `utf-8` 换成该编码的名称，例如 `windows-1252` 或 `shift_jis`。

要逐行使用文件的内容，请将最后一行换成以下代码：

```javascript
lines = readFile( "C:\\Test\\file.txt" ).split( /\r?\n/ );
for( i = 0; i < lines.length; i++ ) {
	if( lines[i] != "" ) {
		document.writeln( ( i + 1 ) + ": " + lines[i] );
	}
}
```

## 写入文件

下面的宏将所选文本写入 UTF-8 文件。如果该文件已存在，则会被替换：

```javascript
#language = "JScript"
stream = new ActiveXObject( "ADODB.Stream" );
stream.Type = 2;
stream.Charset = "utf-8";
stream.Open();
stream.WriteText( document.selection.Text );
stream.SaveToFile( "C:\\Test\\selected.txt", 2 );
stream.Close();
```

该文件带有 Unicode 签名 (BOM)。

## 在日志中添加一行

下面的宏将时间和文档名称添加到日志文件。如果该文件不存在，宏会创建它：

```javascript
#language = "JScript"
fso = new ActiveXObject( "Scripting.FileSystemObject" );
file = fso.OpenTextFile( "C:\\Test\\log.txt", 8, true, -1 );
file.WriteLine( new Date().toLocaleString() + "\t" + document.Name );
file.Close();
```

8 表示在文件末尾写入，-1 表示 UTF-16。

## 提示

- 要检查文件是否存在，请使用 [`FileExists` 方法](../shell/file_exists)。
- 在 JavaScript 中，路径中的每个反斜杠都要写成 `\\`。
- 对于替换列表，你也可以[导入 TSV 文件](../filters/import)。

## 另请参阅

- [打开、新建和保存文件 (教程)](tutorial_open_save)
- [复制一个文件 (教程)](tutorial_copyfile)
