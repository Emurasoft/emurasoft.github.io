# 不開啟檔案即可讀取和寫入檔案 (教學) {{win}}

巨集可以使用未在 EmEditor 中開啟的檔案，例如讀取單字清單或寫入記錄檔。這些巨集會使用 Windows 的物件，因此需要 JScript 引擎。

## 讀取檔案

此巨集會在游標處插入 UTF-8 檔案的文字：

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

如果是其他編碼，請寫上該編碼的名稱來代替 `utf-8`，例如 `windows-1252` 或 `shift_jis`。

若要逐行使用文字，請將最後一行改寫為：

```javascript
lines = readFile( "C:\\Test\\file.txt" ).split( /\r?\n/ );
for( i = 0; i < lines.length; i++ ) {
	if( lines[i] != "" ) {
		document.writeln( ( i + 1 ) + ": " + lines[i] );
	}
}
```

## 寫入檔案

此巨集會將選取的文字寫入 UTF-8 檔案。如果檔案已存在，則會取代該檔案：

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

此檔案會包含 Unicode 簽名 (BOM)。

## 在記錄檔中加上一行

此巨集會將時間和文件的名稱加到記錄檔中。如果檔案不存在，巨集會建立該檔案：

```javascript
#language = "JScript"
fso = new ActiveXObject( "Scripting.FileSystemObject" );
file = fso.OpenTextFile( "C:\\Test\\log.txt", 8, true, -1 );
file.WriteLine( new Date().toLocaleString() + "\t" + document.Name );
file.Close();
```

8 表示寫入檔案的結尾，-1 表示 UTF-16。

## 提示

- 若要查看檔案是否存在，請使用 [`FileExists` 方法](../shell/file_exists)。
- 在 JavaScript 中，路徑的每個反斜線都要寫成 `\\`。
- 如果是取代用的清單，您也可以[匯入 TSV 檔案](../filters/import)。

## 另請參閱

- [開啟、建立和儲存檔案 (教學)](tutorial_open_save)
- [複製一個檔案 (教學)](tutorial_copyfile)
