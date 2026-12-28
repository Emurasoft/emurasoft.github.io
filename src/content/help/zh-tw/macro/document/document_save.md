# Save 方法 (Document 物件)

儲存文件。

### \[JavaScript\]

```javascript
document.Save( [ strName ] );
```

### \[VBScript\]

```vbscript
document.Save [ strName ]
```

## 參數

`strName`

可選項。指定要儲存的檔案的完整路徑名稱。如果被省略，會顯示 **另存為** 對話方塊。

## 範例

### \[JavaScript\]

以下範例會將文件儲存為指定的檔案。

```javascript
document.Save( "C:\\Test\\file.txt" );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
