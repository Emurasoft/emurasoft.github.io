# VisibleLinesAbove プロパティ (Filters コレクション)

一致した行の上に表示する行数を指定します。

### \[JavaScript\]

```javascript
n = list.VisibleLinesAbove;
list.VisibleLinesAbove = n;
```

### \[VBScript\]

```vbscript
n = list.VisibleLinesAbove
list.VisibleLinesAbove = n
```

## 注意

値は 0 から 20 の範囲である必要があります。

## 例

### \[JavaScript\]

次の例では、「cherry」を含む行と、その上下の 1 行ずつを表示します。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "cherry", true );
fs.VisibleLinesAbove = 1;
fs.VisibleLinesBelow = 1;
document.filters = fs;
```

## バージョン

EmEditor Professional Version 16.2 以上で利用できます。
