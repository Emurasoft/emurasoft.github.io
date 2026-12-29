# selection プロパティ (Document オブジェクト)

[Selection オブジェクト](../selection/index) を取得します。

### \[JavaScript\]

```javascript
sel = document.selection;
```

### \[VBScript\]

```vbscript
Set sel = document.selection
```

## 例

### \[JavaScript\]

次の例では、カーソルのある行を選択し、その文字列を表示します。

```javascript
sel = document.selection;
sel.SelectLine();
alert( sel.Text );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
