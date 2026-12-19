# GetFileAttributes 方法 (Shell 物件)

返回指定檔案或資料夾的屬性。

### \[JavaScript\]

```javascript
nAttr = shell.GetFileAttributes( strFile );
```

### \[VBScript\]

```vbscript
nAttr = shell.GetFileAttributes( strFile )
```

## 參數

`strFile`

用於檢索屬性的檔案或資料夾的完整路徑和名稱。

## 範例

### \[JavaScript\]

```javascript
nAttr = shell.GetFileAttributes( "C:\\Test\\file.txt" );
```

### \[VBScript\]

```vbscript
nAttr = shell.GetFileAttributes( "C:\Test\file.txt" )
```

## 返回值

返回以下值的組合。

|     |     |
| --- | --- |
| 值 | 描述 |
| 1 | 唯讀 |
| 2 | 隱藏 |
| 4 | 系統 |
| 16 | 目錄 |
| 32 | 封存 |
| 128 | 正常 (未設定其他屬性) |
| 256 | 暫存 |
| 512 | 疏鬆檔案 |
| 1024 | 重新分析點 |
| 2048 | 已壓縮 |
| 4096 | 離線 |
| 8192 | 不編製內容索引 |
| 16384 | 已加密 |

如果檔案或資料夾不存在，會發生錯誤。

## 版本

支援 EmEditor Professional 22.1 或之後的版本。
