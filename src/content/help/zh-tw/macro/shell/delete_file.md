# DeleteFile 方法 (Shell 物件)

刪除一個或多個指定的檔案。

### \[JavaScript\]

```javascript
shell.DeleteFile( strFile );
```

### \[VBScript\]

```vbscript
shell.DeleteFile strFile
```

## 參數

`strFile`

要刪除的檔案的名稱。它可以在最後一個路徑組件中包含萬用字元。

## 備註

刪除的項目不會移到資源回收筒。如果刪除失敗，會發生錯誤。

## 範例

### \[JavaScript\]

```javascript
shell.DeleteFile( "C:\\Test\\*.txt" );
```

### \[VBScript\]

```vbscript
shell.DeleteFile "C:\Test\*.txt"
```

## 版本

支援 EmEditor Professional 22.1 或之後的版本。
