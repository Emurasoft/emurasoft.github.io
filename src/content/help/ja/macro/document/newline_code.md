# NewlineCode プロパティ (Document オブジェクト)

文書の改行コードを取得します。

### \[JavaScript\]

```javascript
nNewlineCode = document.NewlineCode;
```

### \[VBScript\]

```vbscript
nNewlineCode = document.NewlineCode
```

## パラメーター

`nNewlineCode`

次のいずれかの値を取得します。

|     |     |
| --- | --- |
| eeCrAndLf | CR+LF |
| eeCrOnly | CR only |
| eeLfOnly | LF only |
| eeNewlineMixed | Mixed |

## 例

### \[JavaScript\]

次の例では、文書に異なる種類の改行コードが含まれている場合にメッセージを表示します。

```javascript
if( document.NewlineCode == eeNewlineMixed ) {
	alert( "Different newline characters" );
}
```

## バージョン

EmEditor Professional Version 17.6 以上で利用できます。
