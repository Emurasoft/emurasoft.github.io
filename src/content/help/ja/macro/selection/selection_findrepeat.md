# FindRepeat メソッド (Selection オブジェクト)

前回検索した文字列を再度検索します。

### \[JavaScript\]

```javascript
bFound = document.selection.FindRepeat( nFlags );
```

### \[VBScript\]

```vbscript
bFound = document.selection.FindRepeat( nFlags )
```

## 引数

`nFlags`

次の値の組み合わせを指定します。

|     |     |
| --- | --- |
| eeFindRepeatNext | カーソル位置から下方向に検索します。 |
| eeFindRepeatPrevious | カーソル位置から上方向に検索します。 |
| eeFindRepeatWord | 選択範囲が空の場合、カーソル位置の単語を検索します。 |

## 戻り値

文字列が見つかった場合は true を、見つからない場合は false を返します。

## 解説

カーソルが単語の先頭にある場合、eeFindRepeatWord を指定すると、最初はカーソル位置の単語が見つかります。次の単語に移動するには、このメソッドを呼び出す前に単語を選択してください。

文書の末尾に達すると、文書の先頭から検索を続けるかどうかを確認するメッセージが表示されます。このメッセージを表示せずに検索するには、[`Find` メソッド](selection_find)に eeFindReplaceQuiet を指定します。

## 例

### \[JavaScript\]

次の例では、カーソル位置の単語が次に出現する場所に移動します。

```javascript
document.selection.SelectWord();
document.selection.FindRepeat( eeFindRepeatNext | eeFindRepeatWord );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
