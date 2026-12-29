# DeleteLeft 方法 (Selection 物件)

刪除所選內容。如果選定內容是空的，那麼刪除游標左邊的指定字元數。

### \[JavaScript\]

```javascript
document.selection.DeleteLeft( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.DeleteLeft [ nCount ]
```

## 參數

`nCount`

選用。指定游標左邊要刪除的字元數。預設值為 1。如果指定的是負數，那這個方法與 [**Delete** 方法](selection_delete) 的行為相同。如果指定的是 0，會刪除游標往左的 1 個字元數。

## 範例

### \[JavaScript\]

以下範例會刪除該行的最後兩個字元。

```javascript
document.selection.EndOfLine( false, eeLineLogical );
document.selection.DeleteLeft( 2 );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
