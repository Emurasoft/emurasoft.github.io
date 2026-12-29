# TextLength プロパティ (Document オブジェクト)

文書のテキストの長さを取得します。文書に含まれる UTF-16 文字が 0x7fffffff 文字を超える場合、このプロパティの値はその長さに切り詰められます。

### \[JavaScript\]

```javascript
len = document.TextLength;
```

### \[VBScript\]

```vbscript
len = document.TextLength
```

## 解説

改行コードも文字数に含まれます。CR+LF は 2 文字として数えられます。

## 例

### \[JavaScript\]

次の例では、文書の文字数を表示します。

```javascript
alert( document.TextLength );
```

## バージョン

EmEditor Professional Version 26.3 以上で利用できます。
