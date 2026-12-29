# TextLength プロパティ (Selection オブジェクト)

選択テキストの長さを取得します。UTF-16 文字数での長さが 0x7fffffff を超える場合、プロパティはその長さに切り詰められます。

### \[JavaScript\]

```javascript
len = document.selection.TextLength;
```

### \[VBScript\]

```vbscript
len = document.selection.TextLength
```

## 解説

改行コードも文字数に含まれます。CR+LF は 2 文字として数えられます。

## 例

### \[JavaScript\]

次の例では、選択した文字数をステータス バーに表示します。

```javascript
status = document.selection.TextLength + " characters";
```

## バージョン

EmEditor Professional Version 26.1 以上で利用できます。
