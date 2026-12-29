# ファイルから検索する (チュートリアル)

[`FindInFiles` メソッド](../editor/editor_findinfiles)は、フォルダー内のファイルを検索します。次のマクロは、フォルダーとそのサブフォルダーのテキスト ファイルを検索し、結果の一覧をアウトプット バーに表示します。

```javascript
n = editor.FindInFiles( "error", "C:\\Test\\*.txt", eeFindRecursive | eeFindOutput );
status = n + " 行見つかりました。";
```

一覧の行をダブル クリックすると、そのファイルが開きます。

- ほかの拡張子のファイルも検索するには、`"C:\\Test\\*.txt;*.log"` のように、セミコロンで区切って指定します。
- 各ファイルのエンコードを自動的に検出するには、`eeOpenDetectUTF8` または `eeOpenDetectAll` を指定します。
- 結果が 1,000 件になった時に検索を停止するには、最後のパラメーターに件数の上限を指定します。

## 結果を新しい文書に出力するには

`eeFindOutput` を指定しない場合、現在の文書の内容は検索結果に置き換わります。そのため、先に新しい文書を作成します。次のマクロは、すべてのメール アドレスの一覧を、ファイル名を付けずに作成します。

```javascript
editor.NewFile();
editor.FindInFiles( "[\\w.+-]+@[\\w-]+\\.[\\w.]+", "C:\\Test\\*.txt", eeFindRecursive | eeFindReplaceRegExp | eeFindMatchedOnly );
```

## 結果の一覧をマクロで使用するには

`eeFindFileNamesOnly` を指定すると、結果の各行は、ファイルのパスとコロンになります。次のマクロは、コロンを取り除き、一覧の最初のファイルを開きます。

```javascript
editor.NewFile();
n = editor.FindInFiles( "error", "C:\\Test\\*.txt", eeFindFileNamesOnly );
if( n > 0 ) {
	strPath = document.GetLine( 1 ).replace( /:\s*$/, "" );
	editor.OpenFile( strPath, 0, eeOpenAllowNewWindow );
}
```

## 関連項目

- [ファイルから検索するには](../../howto/search/search_grep)
- [ファイルから置換する (チュートリアル)](tutorial_replace_in_files)
