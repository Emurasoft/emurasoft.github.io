# NarrowingBottom 屬性 (Document 物件)

檢索或設定僅編輯區域的底部 ( y 軸)。-1 代表沒有設定僅編輯選區。該值是僅編輯區域最後一行的下一行的行號（從 0 開始）。例如，10 表示僅編輯區域到文件的第 10 行為止。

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

## 範例

### \[JavaScript\]

以下範例只允許編輯前兩行。

```javascript
document.NarrowingTop = 0;
document.NarrowingBottom = 2;
```

## 版本

支援 EmEditor 14.6 或之後的版本。
