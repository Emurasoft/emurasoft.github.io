# VisibleLinesBelow プロパティ (Filters コレクション)

一致した行の下に表示する行数を指定します。

### \[JavaScript\]

```javascript
n = list.VisibleLinesBelow;
list.VisibleLinesBelow = n;
```

### \[VBScript\]

```vbscript
n = list.VisibleLinesBelow
list.VisibleLinesBelow = n
```

## 注意

値は 0 から 20 の範囲である必要があります。

## 例

### \[JavaScript\]

次の例では、一致する各行の下の 2 行も表示します。

```javascript
fs = document.filters;
fs.VisibleLinesBelow = 2;
document.filters = fs;
```

## バージョン

EmEditor Professional Version 16.2 以上で利用できます。
