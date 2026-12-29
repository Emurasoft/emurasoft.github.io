# Collapse メソッド (Selection オブジェクト)

選択を解除します。

### \[JavaScript\]

```javascript
document.selection.Collapse();
```

### \[VBScript\]

```vbscript
document.selection.Collapse
```

## 例

### \[JavaScript\]

次の例では、単語を選択してその文字列を取得し、選択を解除します。

```javascript
document.selection.SelectWord();
str = document.selection.Text;
document.selection.Collapse();
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
