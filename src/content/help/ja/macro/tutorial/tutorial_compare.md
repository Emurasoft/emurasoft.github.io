# 文書を比較する (チュートリアル)

[`Compare` メソッド](../editor/compare)は、開いている 2 つの文書を比較します。このメソッドを使用するには、タブが有効になっている必要があります。`":1"` はグループの 1 番目の文書、`":2"` は 2 番目の文書です。

```javascript
n = editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeCompareQuiet, ":1", ":2" );
if( n == eeMatched ) {
	alert( "2 つの文書は同じです。" );
}
```

文書が異なる場合、EmEditor は 2 つの文書を左右に並べ、異なる部分を色付きで表示します。`"old.txt"` のように、文書の名前を指定することもできます。`eeCompareQuiet` を指定すると、EmEditor のメッセージは表示されません。

## 2 つのファイルを比較するには

次のマクロは、2 つのファイルを開いて比較します。行末の空白の違いは無視します。

```javascript
editor.OpenFile( "C:\\Test\\old.txt", 0, eeOpenAllowNewWindow );
editor.OpenFile( "C:\\Test\\new.txt", 0, eeOpenAllowNewWindow );
editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeIgnoreTrailingSpaces, "C:\\Test\\old.txt", "C:\\Test\\new.txt" );
```

無視した部分だけが異なる場合、`Compare` は `eeMatched` ではなく `eeMatchedIgnored` を返します。

## 2 つの文書が同じかどうかだけを調べるには

`eeCompareQuick` を指定すると、異なる部分は表示されません。

```javascript
n = editor.Compare( eeCompareQuick | eeCompareQuiet, ":1", ":2" );
alert( n == eeMatched ? "同じ" : "異なる" );
```

## レポートを保存するには

次のマクロは、異なる行だけをレポートに保存し、比較を終了します。

```javascript
editor.Compare( eeCompareQuality3 | eeCompareGenerateReport | eeCompareReportDiffOnly | eeCompareResetAfter, ":1", ":2", "C:\\Test\\report.txt" );
```

## 比較を終了するには

```javascript
editor.Compare( eeCompareReset, ":1", ":2" );
```

## 関連項目

- [2 つの文書を比較するには](../../howto/edit/edit_compare)
- [開いているすべての文書を処理する (チュートリアル)](tutorial_documents)
