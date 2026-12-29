# SelectAll メソッド (Selection オブジェクト)

開いている文書の全体を選択します。

### \[JavaScript\]

```javascript
document.selection.SelectAll();
```

### \[VBScript\]

```vbscript
document.selection.SelectAll
```

## 例

### \[JavaScript\]

次の例では、改行コードを除いた文書の文字数を表示します。

```javascript
document.selection.SelectAll();
str = document.selection.Text.replace( /[\r\n]/g, "" );
document.selection.Collapse();
alert( str.length );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
