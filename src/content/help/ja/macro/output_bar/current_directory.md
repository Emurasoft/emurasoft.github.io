# CurrentDirectory プロパティ (OutputBar オブジェクト)

アウトプット バーにカレント ディレクトリを設定します。この情報は、テキストがカレント ディレクトリからしかジャンプできない相対パスを含む場合に必要です。

### \[JavaScript\]

```javascript
OutputBar.CurrentDirectory = szCurrDir;
```

### \[VBScript\]

```vbscript
OutputBar.CurrentDirectory = szCurrDir
```

## 例

### \[JavaScript\]

次の例では、「apple」を含む行の一覧を表示します。アウトプット バーの行をダブル クリックすると、ファイルのその行に移動します。ファイル名にはフォルダーが含まれていないため、このマクロは文書のフォルダーを設定しています。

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

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
