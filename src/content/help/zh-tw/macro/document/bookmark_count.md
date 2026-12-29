# BookmarkCount 屬性 (Document 物件)

檢索文件中的書籤數。

### \[JavaScript\]

```javascript
n = document.BookmarkCount;
```

### \[VBScript\]

```vbscript
n = document.BookmarkCount
```

## 範例

### \[JavaScript\]

以下範例會在目前的行上設定書籤，並顯示書籤的數目。

```javascript
document.selection.SetBookmark();
alert( document.BookmarkCount );
```

## 版本

支援 EmEditor Professional 17.9 或之後的版本。
