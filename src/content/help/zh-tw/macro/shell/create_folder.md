# CreateFolder 方法 (Shell 對象)

創建一個資料夾。

### \[JavaScript\]

```javascript
shell.CreateFolder( strFolder );
```

### \[VBScript\]

```vbscript
shell.CreateFolder strFolder
```

## 參數

`strFolder`

指定要創建的資料夾。

## 備註

只會創建路徑的最後一個資料夾；其父資料夾必須存在。如果資料夾已存在，會發生錯誤。

## 範例

### \[JavaScript\]

```javascript
shell.CreateFolder( "C:\\Test" );
```

### \[VBScript\]

```vbscript
shell.CreateFolder "C:\Test"
```

## 版本

支持 EmEditor Professional 22.1 或之後的版本。
