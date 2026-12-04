# DeleteFile 方法 (Shell 對象)

刪除一個或多個指定的檔案。

## 

### \[JavaScript\]

```javascript
shell.DeleteFile( strFile );
```

### \[VBScript\]

```vbscript
shell.DeleteFile strFile
```

## 參數

_strFile_

要刪除的檔案的名稱。它可以在最後一個路徑組件中包含通配符。

## 範例

### \[JavaScript\]

```javascript
shell.DeleteFile( "C:\\\\Test\\\\\*.txt" );
```

### \[VBScript\]

```vbscript
shell.DeleteFile "C:\\Test\\\*.txt"
```

## 版本

支持 EmEditor Professional 22.1 或之後的版本。
