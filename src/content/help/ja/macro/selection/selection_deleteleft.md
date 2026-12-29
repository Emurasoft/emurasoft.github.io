# DeleteLeft メソッド (Selection オブジェクト)

選択範囲を削除します。選択が空の場合は、左側の指定した文字数だけ削除します。

### \[JavaScript\]

```javascript
document.selection.DeleteLeft( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.DeleteLeft [ nCount ]
```

## 引数

`nCount`

省略可能。左側に削除する文字数を指定します。省略すると、1 を指定することになります。0 より小さい数を指定すると、 [Delete メソッド](selection_delete) のように動作します。0 を指定すると、1 を指定したように動作します。

## 例

### \[JavaScript\]

次の例では、行の最後の 2 文字を削除します。

```javascript
document.selection.EndOfLine( false, eeLineLogical );
document.selection.DeleteLeft( 2 );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
