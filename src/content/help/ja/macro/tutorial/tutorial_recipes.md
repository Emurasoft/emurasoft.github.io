# 便利な短いマクロ (チュートリアル)

ここで紹介するマクロは、そのまま使用することも、独自のマクロの出発点として使用することもできます。使用するには、マクロを新しい文書にコピーし、拡張子 `.jsee` を付けて保存してから、\[マクロ\] メニューの [\[これを選択\]](../../cmd/macros/macro_select_this) を選択します。その後、[マクロを実行](tutorial_run)します。

## 余分な空白と空の行を削除する

次のマクロは、行末の空白を削除し、段落の間の空の行を 1 行だけにします。

```javascript
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
document.selection.Replace( "^\\n(?=\\n)", "", eeReplaceAll | eeFindReplaceRegExp );
```

## 各行を引用符で囲む

次のマクロは、プログラムや SQL で使用する一覧を作成します。

```javascript
document.selection.Replace( "^(.+)$", "'\\1',", eeReplaceAll | eeFindReplaceRegExp );
```

## 単語の数を数える

次のマクロは、カーソル位置の単語が文書全体に出現する回数を数えます。

```javascript
if( document.selection.IsEmpty ) {
	document.selection.SelectWord();
}
str = document.selection.Text;
n = document.selection.Find( str, eeFindCount | eeFindReplaceOnlyWord );
alert( str + ": " + n );
```

## 数値を合計する

次のマクロは、選択した行または選択した列の数値を合計します。

```javascript
alert( "合計: " + document.selection.Sum + "\r\n平均: " + document.selection.Average );
```

## 日付を挿入する

次のマクロは、2026-01-31 の形式で日付を挿入します。

```javascript
d = new Date();
m = d.getMonth() + 1;
day = d.getDate();
document.write( d.getFullYear() + "-" + ( m < 10 ? "0" : "" ) + m + "-" + ( day < 10 ? "0" : "" ) + day );
```

## ファイル名を挿入する

次のマクロは、拡張子を除いたファイル名を挿入します。

```javascript
document.write( document.Name.replace( /\.[^.]*$/, "" ) );
```

## 選択した文字列を HTML タグで囲む

```javascript
str = prompt( "タグ:", "b" );
if( str != "" ) {
	document.selection.Text = "<" + str + ">" + document.selection.Text + "</" + str + ">";
}
```

## 一致する文字列を新しい文書にコピーする

次のマクロは、文書内のすべての Web アドレスの一覧を作成します。

```javascript
document.selection.Find( "https?://[^\\s\"'<>)]+", eeFindExtract | eeFindReplaceRegExp | eeFindMatchedOnly );
```

## 関連項目

- [使用するメソッドを探す (チュートリアル)](tutorial_tasks)
- [マクロのツール バー ボタンを作成する (チュートリアル)](tutorial_toolbar)
- [日付と時刻を処理する (チュートリアル)](tutorial_date)
- [数値を処理する (チュートリアル)](tutorial_numbers)
