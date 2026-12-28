# NarrowingTop 屬性 (Document 物件)

檢索或設定僅編輯區域的頂部 ( y 軸)。-1 代表沒有設定僅編輯選區。該值是僅編輯區域第一行的行號（從 0 開始），因此文件的第一行為 0。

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

## 範例

### \[JavaScript\]

以下範例只允許編輯第 2 行到第 3 行。

```javascript
document.NarrowingTop = 1;
document.NarrowingBottom = 3;
```

## 版本

支援 EmEditor 14.6 或之後的版本。
