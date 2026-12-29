# NarrowingBottom プロパティ (Document オブジェクト)

部分編集の最下部の位置 (Y 座標) を取得、または設定します。-1 は、部分編集が設定されていないことを意味します。値は、部分編集の最後の行の次の行の 0 を基底とする行番号です。例えば、10 は、部分編集が文書の 10 行目で終わることを意味します。

### \[JavaScript\]

```javascript
n = document.NarrowingBottom;
document.NarrowingBottom = n;
```

### \[VBScript\]

```vbscript
n = document.NarrowingBottom
document.NarrowingBottom = n
```

## 例

### \[JavaScript\]

次の例では、最初の 2 行だけを編集できるようにします。

```javascript
document.NarrowingTop = 0;
document.NarrowingBottom = 2;
```

## バージョン

EmEditor Professional Version 14.6 以上で利用できます。
