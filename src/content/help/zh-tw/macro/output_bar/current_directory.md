# CurrentDirectory 屬性 (OutputBar 物件)

為輸出列設定目前目錄。如果文字包含只能從目前目錄跳至的相對路徑，則需要此資訊。

### \[JavaScript\]

```javascript
OutputBar.CurrentDirectory = szCurrDir;
```

### \[VBScript\]

```vbscript
OutputBar.CurrentDirectory = szCurrDir
```

## 範例

### \[JavaScript\]

以下範例會列出包含「apple」的行。在輸出列中按兩下某一行，即可移至檔案中的該行。檔案名稱不含資料夾，因此巨集會設定文件的資料夾。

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

支援 EmEditor 7.00 或之後的版本。
