# NarrowingTop プロパティ (Document オブジェクト)

部分編集の最上部の位置 (Y 座標) を取得、または設定します。-1 は、部分編集が設定されていないことを意味します。値は、部分編集の最初の行の 0 を基底とする行番号です。文書の最初の行は 0 になります。

### \[JavaScript\]

```javascript
n = document.NarrowingTop;
document.NarrowingTop = n;
```

### \[VBScript\]

```vbscript
n = document.NarrowingTop
document.NarrowingTop = n
```

## 例

### \[JavaScript\]

次の例では、2 行目から 3 行目までだけを編集できるようにします。

```javascript
document.NarrowingTop = 1;
document.NarrowingBottom = 3;
```

## バージョン

EmEditor Professional Version 14.6 以上で利用できます。
