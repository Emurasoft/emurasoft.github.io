# SelectLine メソッド (Selection オブジェクト)

カーソル位置の論理行を選択します。

### \[JavaScript\]

```javascript
document.selection.SelectLine();
```

### \[VBScript\]

```vbscript
document.selection.SelectLine
```

## 例

### \[JavaScript\]

次の例では、カーソルのある行を小文字に変換します。

```javascript
document.selection.SelectLine();
document.selection.ChangeCase( eeCaseLowerCase );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
