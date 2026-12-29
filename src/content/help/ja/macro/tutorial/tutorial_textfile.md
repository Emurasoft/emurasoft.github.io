# ファイルを開かずに読み書きする (チュートリアル) {{win}}

マクロでは、EmEditor で開いていないファイルも使用できます。たとえば、単語の一覧を読み込んだり、ログを書き込んだりできます。以下のマクロは Windows のオブジェクトを使用するため、JScript エンジンが必要です。

## ファイルを読み込むには

次のマクロは、UTF-8 のファイルの内容をカーソル位置に挿入します。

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

ほかのエンコードの場合は、`utf-8` の代わりに、`windows-1252` や `shift_jis` など、そのエンコードの名前を書きます。

1 行ずつ処理するには、最後の行の代わりに、次のように書きます。

```javascript
lines = readFile( "C:\\Test\\file.txt" ).split( /\r?\n/ );
for( i = 0; i < lines.length; i++ ) {
	if( lines[i] != "" ) {
		document.writeln( ( i + 1 ) + ": " + lines[i] );
	}
}
```

## ファイルに書き込むには

次のマクロは、選択した文字列を UTF-8 のファイルに書き込みます。ファイルが既に存在する場合は、置き換えられます。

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

このファイルには、Unicode サイン (BOM) が付きます。

## ログに 1 行を追加するには

次のマクロは、時刻と文書の名前をログ ファイルに追加します。ファイルが存在しない場合は、新しく作成します。

```javascript
#language = "JScript"
fso = new ActiveXObject( "Scripting.FileSystemObject" );
file = fso.OpenTextFile( "C:\\Test\\log.txt", 8, true, -1 );
file.WriteLine( new Date().toLocaleString() + "\t" + document.Name );
file.Close();
```

8 はファイルの末尾に書き込むこと、-1 は UTF-16 を使用することを表します。

## ヒント

- ファイルが存在するかどうかを調べるには、[`FileExists` メソッド](../shell/file_exists)を使用します。
- JavaScript では、パスの円記号 (バックスラッシュ) を、それぞれ `\\` と書きます。
- 置換する単語の一覧を使用する場合は、[TSV ファイルをインポート](../filters/import)することもできます。

## 関連項目

- [ファイルを開く、作成する、保存する (チュートリアル)](tutorial_open_save)
- [ファイルをコピーする (チュートリアル)](tutorial_copyfile)
