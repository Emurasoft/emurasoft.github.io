# 開いているすべての文書を処理する (チュートリアル)

[`Documents` コレクション](../documents/index)には、現在のタブ グループのすべての文書が含まれています。次のマクロは、各文書の文字列を置換します。

```javascript
nCount = 0;
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	docs.Item( i ).Activate();
	nCount += document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase );
}
alert( nCount + " 個の文字列を置換しました。" );
```

[`Activate` メソッド](../document/document_activate)は、その文書を表示します。このメソッドを実行した後は、`document` はその文書を表します。

単純な検索や置換では、ループは必要ありません。`eeFindReplaceOpenDoc` フラグを指定すると、グループのすべての文書が対象になります。

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase | eeFindReplaceOpenDoc );
```

## すべての文書を 1 つにまとめるには

```javascript
list = [];
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	list.push( docs.Item( i ).Text );
}
editor.NewFile();
document.write( list.join( "\r\n" ) );
```

## ループを書かずに処理するには

[\[一時オプションを設定して実行\] コマンド](../../cmd/macros/macro_run_options)を使用すると、どのマクロでも、開いている各文書、または追加した各ファイルに対して実行できます。
