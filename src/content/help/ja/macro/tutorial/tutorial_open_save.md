# ファイルを開く、作成する、保存する (チュートリアル)

## ファイルを作成するには

```javascript
editor.NewFile();
document.write( "Hello!" );
document.Save( "C:\\Test\\hello.txt" );
```

JavaScript の文字列では、円記号 (バックスラッシュ) を 2 つ続けて書きます。

[`NewFile`](../editor/editor_newfile) または [`OpenFile`](../editor/editor_openfile) を実行した後は、`document` は新しい文書を表します。

## ファイルを開くには

```javascript
strFile = "C:\\Test\\hello.txt";
if( shell.FileExists( strFile ) ) {
	editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
}
else {
	alert( strFile + " は存在しません。" );
}
```

`eeOpenAllowNewWindow` を指定してください。このフラグを指定しないと、現在の文書の代わりにファイルが開き、現在の文書の変更を保存するかどうかを確認するメッセージが表示されます。

エンコードを指定するには、0 の代わりに、`eeEncodingUTF8` などの[エンコード定数](../const/const_encoding)を書きます。

## 変更を保存するには

```javascript
document.Save( document.FullName );
```

名前を指定せずに [`Save` メソッド](../document/document_save)を呼び出すと、\[名前を付けて保存\] ダイアログ ボックスが表示されます。新しい文書の `FullName` はまだパスではないため、次のように使い分けます。

```javascript
if( document.Untitled ) {
	document.Save();
}
else {
	document.Save( document.FullName );
}
```

次のマクロは、文書を Unicode サイン (BOM) なしの UTF-8 で保存します。

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = false;
document.Save( "C:\\Test\\utf8.txt" );
```

## 文書を閉じるには

```javascript
document.Saved = true;
document.Close();
```

最初の行は、保存する変更がないことを EmEditor に伝えるため、確認のメッセージは表示されません。確認のメッセージを表示する場合は、この行を省略してください。
