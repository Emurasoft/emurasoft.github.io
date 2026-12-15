# DeleteFolder 方法 (Shell 對象)

刪除一個或多個指定的資料夾及其內容。指定的資料夾即使不為空也會被刪除。

### \[JavaScript\]

```javascript
shell.DeleteFolder( strFolder );
```

### \[VBScript\]

```vbscript
shell.DeleteFolder strFolder
```

## 參數

`strFolder`

要刪除的資料夾的名稱。它可以在最後一個路徑組件中包含萬用字元。

## 備註

刪除的項目不會移到資源回收筒。如果刪除失敗，會發生錯誤。

## 範例

### \[JavaScript\]

```javascript
shell.DeleteFolder( "C:\\Test\\folder" );
```

### \[VBScript\]

```vbscript
shell.DeleteFolder "C:\Test\folder"
```

## 版本

支援 EmEditor Professional 22.1 或之後的版本。
