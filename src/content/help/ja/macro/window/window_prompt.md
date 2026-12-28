# prompt メソッド (Window オブジェクト)

文字列を入力するためのダイアログ ボックスを表示します。

### \[JavaScript\]

```javascript
strAnswer = prompt( strMessage, strDefault[, flags] );
```

### \[VBScript\]

```vbscript
strAnswer = prompt( strMessage, strDefault[, flags] )
```

## パラメーター

`strMessage`

表示する文字列を指定します。

`strDefault`

テキスト ボックスに既定で表示される文字列を指定します。

`flags`

省略可能。次の値のいずれかを指定します。省略すると 0 を指定することになります。

|     |     |
| --- | --- |
| 0 | 1行テキスト ボックスを表示します。 |
| eePromptMultiline | 複数行のテキスト ボックスを表示します。 |

## 戻り値

\[OK\] ボタンを選択した場合は、テキスト ボックスに入力された文字列を返します。\[キャンセル\] ボタンを選択した場合は、空の文字列を返します。

## 例

### \[JavaScript\]

次の例では、行番号の入力を求め、その行にカーソルを移動します。

```javascript
str = prompt( "Line number", "1" );
if( str != "" ) {
	document.selection.SetActivePoint( eePosLogical, 1, parseInt( str, 10 ) );
}
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。`flags` パラメーターは Version 20.3 で追加されました。
