# SaveAll メソッド (Editor オブジェクト)

すべての EmEditor で開かれているファイルを保存します。

### \[JavaScript\]

```javascript
editor.SaveAll();
```

### \[VBScript\]

```vbscript
editor.SaveAll
```

## 例

### \[JavaScript\]

次の例では、グループのすべての文書で文字列を置換し、すべての文書を保存します。

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceOpenDoc );
editor.SaveAll();
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
