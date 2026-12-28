# 必要な行だけを表示する (チュートリアル)

[`Filter` メソッド](../document/filter)を使用すると、[フィルター ツール バー](../../howto/search/search_filter)と同じように、指定した文字列を含む行だけを表示できます。

次のマクロは、「error」を含む行のうち、「test」を含まない行だけを表示します。

```javascript
document.Filter( "error", 0, 0 );
document.Filter( "test", 0, eeFindKeepPrevious | eeFindNegative );
```

2 行目では、最初のフィルターが解除されないように、`eeFindKeepPrevious` を指定しています。

すべての行を再び表示するには、次のように書きます。

```javascript
document.Filter( "", 0, 0 );
```

## 行を新しい文書にコピーするには

次のマクロは、「error」を含む行を新しい文書に出力します。フィルターは必要ありません。

```javascript
n = document.selection.Find( "error", eeFindExtract | eeFindLineOnly );
alert( n );
```

## 行を削除するには

次のマクロは、「error」を含むすべての行を、改行コードも含めて削除します。

```javascript
document.selection.Replace( "^.*error.*\\n", "", eeReplaceAll | eeFindReplaceRegExp );
```

多数の条件を一度に使用する方法については、[`Filters` コレクション](../filters/index)を参照してください。
