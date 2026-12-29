# SelectWord メソッド (Selection オブジェクト)

カーソル位置にある単語を選択します。

### \[JavaScript\]

```javascript
document.selection.SelectWord();
```

### \[VBScript\]

```vbscript
document.selection.SelectWord
```

## 例

### \[JavaScript\]

次の例では、カーソル位置の単語を表示します。

```javascript
document.selection.SelectWord();
alert( document.selection.Text );
```

## バージョン

EmEditor Professional Version 4.03 以上で利用できます。Version 4.02 以下では、SetCurrentWord という名称でした。
