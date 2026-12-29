# alert メソッド (Window オブジェクト)

\[OK\] ボタンが付いたダイアログ ボックス内にメッセージを表示します。

### \[JavaScript\]

```javascript
alert( strMessage[, strMessage2] );
```

### \[VBScript\]

```vbscript
alert strMessage[, strMessage2]
```

## パラメーター

`strMessage`

表示する文字列を指定します。

`strMessage2`

省略可能。最初のメッセージの下に表示する追加の文字列を指定します。

## 解説

ダイアログ ボックスには \[マクロの停止\] チェック ボックスがあります。ユーザーがこれをチェックすると、マクロは停止します。

## 例

### \[JavaScript\]

次の例では、行数を表示します。

```javascript
alert( document.GetLines() + " lines" );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。`strMessage2` パラメーターは Version 20.2 で追加されました。
