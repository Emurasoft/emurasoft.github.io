# DestructiveInsert メソッド (Selection オブジェクト)

既に存在するテキストを上書きしてテキストを挿入します。

### \[JavaScript\]

```javascript
document.selection.DestructiveInsert( str );
```

### \[VBScript\]

```vbscript
document.selection.DestructiveInsert str
```

## 引数

`str`

上書きして挿入するテキストを指定します。

## 例

### \[JavaScript\]

次の例では、文書の最初の 4 文字に「\*\*\*\*」を上書きします。

```javascript
document.selection.StartOfDocument();
document.selection.DestructiveInsert( "****" );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
