# Delete メソッド (Selection オブジェクト)

選択範囲を削除します。選択が空の場合は、右側の指定した文字数だけ削除します。

### \[JavaScript\]

```javascript
document.selection.Delete( [ nCount [, bComplete ] ] );
```

### \[VBScript\]

```vbscript
document.selection.Delete [ nCount [, bComplete ] ]
```

## 引数

`nCount`

省略可能。右側に削除する文字数を指定します。省略すると、1 を指定することになります。0 より小さい数を指定すると、 [DeleteLeft メソッド](selection_deleteleft) のように動作します。0 を指定すると、1 を指定したように動作します。

`bComplete`

省略可能。CSV セルモードの場合、区切り文字も含めて完全に削除するかどうかを指定します。省略すると、False を指定することになります。

## 例

### \[JavaScript\]

次の例では、カーソルのある行を削除します。

```javascript
document.selection.SelectLine();
document.selection.Delete();
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
