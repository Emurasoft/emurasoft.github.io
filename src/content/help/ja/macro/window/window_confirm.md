# confirm メソッド (Window オブジェクト)

\[OK\] ボタンと \[キャンセル\] ボタンが付いたダイアログ ボックス内にメッセージを表示します。

### \[JavaScript\]

```javascript
bAnswer = confirm( strQuestion[, strMessage2] );
```

### \[VBScript\]

```vbscript
bAnswer = confirm( strQuestion[, strMessage2] )
```

## パラメーター

`strQuestion`

表示する文字列を指定します。

`strMessage2`

省略可能。最初のメッセージの下に表示する追加の文字列を指定します。

## 戻り値

\[OK\] ボタンを選択した場合は true を、\[キャンセル\] ボタンを選択した場合は false を返します。

## 解説

ダイアログ ボックスには \[マクロの停止\] チェック ボックスがあります。ユーザーがこれをチェックすると、マクロは停止します。

## 例

### \[JavaScript\]

次の例では、文書の内容を消去する前に確認します。

```javascript
if( confirm( "Delete all the text?" ) ) {
	document.selection.SelectAll();
	document.selection.Delete();
}
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。`strMessage2` パラメーターは Version 20.2 で追加されました。
