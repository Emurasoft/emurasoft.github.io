# Clear メソッド (Filters コレクション)

コレクションのすべてのアイテムを削除します。

### \[JavaScript\]

```javascript
list.Clear();
```

### \[VBScript\]

```vbscript
list.Clear
```

## 例

### \[JavaScript\]

次の例では、すべてのフィルターを削除し、すべての行を表示します。

```javascript
fs = document.filters;
fs.Clear();
document.filters = fs;
```

## バージョン

EmEditor Professional Version 20.0 以上で利用できます。
