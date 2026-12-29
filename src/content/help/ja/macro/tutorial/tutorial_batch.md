# 多数の単語を一度に置換する (チュートリアル)

[`BatchReplace` メソッド](../selection/batch_replace)は、2 つ以上の単語を一度に置換します。検索する文字列と置換後の文字列の組を、[`Filters` コレクション](../filters/index)に追加します。

```javascript
fs = editor.filters;
fs.AddReplace( "colour", "color" );
fs.AddReplace( "centre", "center" );
n = document.selection.BatchReplace( fs, eeReplaceAll );
status = n + " 個の単語を置換しました。";
```

\[元に戻す\] を 1 回実行するだけで、すべての変更を元に戻すことができます。

## 組ごとにオプションを指定するには

[`AddReplace`](../filters/add_replace) の 3 番目のパラメーターには、その組のオプションを指定します。次のマクロは、1 番目の組では大文字と小文字を区別し、2 番目の組では正規表現を使用します。

```javascript
fs = editor.filters;
fs.AddReplace( "IT", "ICT", eeFindReplaceCase | eeFindReplaceOnlyWord );
fs.AddReplace( "(\\d+)/(\\d+)/(\\d+)", "\\3-\\1-\\2", eeFindReplaceRegExp );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 2 つの単語を入れ替えるには

既定では、EmEditor は文書全体で 1 番目の組を置換してから、2 番目の組を置換し、その後も順番に置換します。2 つの単語を入れ替えるには、すべての組を同時に置換する必要があります。そのためには、`eeExFindMulti` を指定します。

```javascript
fs = editor.filters;
fs.AddReplace( "left", "right" );
fs.AddReplace( "right", "left" );
document.selection.BatchReplace( fs, eeReplaceAll, eeExFindMulti );
```

[\[すべて連続置換\] と \[すべて一括置換\] の違い](../../howto/search/batch_vs_bulk)を参照してください。

## ファイルに保存した一覧を使用するには

単語が多い場合は、テキスト ファイルに一覧を作成します。各行に、元の単語、タブ、新しい単語の順に書きます。マクロには、ファイルのパスだけを指定します。

```javascript
fs = editor.filters;
fs.AddReplace( "C:\\Test\\words.txt", "", 0, eeExFindLinkFile );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 多数のファイルの単語を置換するには

同じコレクションを、[`BatchReplaceInFiles` メソッド](../editor/editor_batchreplaceinfiles)で使用します。

```javascript
fs = editor.filters;
fs.AddReplace( "colour", "color" );
fs.AddReplace( "centre", "center" );
n = editor.BatchReplaceInFiles( fs, "C:\\Test\\*.txt", eeReplaceBackup, 0, "", "C:\\Backup" );
alert( n );
```

`eeReplaceBackup` を指定すると、元のファイルがバックアップ フォルダーに保存されます。

## 関連項目

- [複数の単語を一度に検索または置換するには](../../howto/search/search_batch)
- [ファイルから置換する (チュートリアル)](tutorial_replace_in_files)
