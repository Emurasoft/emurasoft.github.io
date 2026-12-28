# Stderr 方法 (Editor 物件)

將字串寫入標準錯誤。

### \[JavaScript\]

```javascript
editor.Stderr( str );
```

### \[VBScript\]

```vbscript
editor.Stderr str
```

## 參數

`str`

指定要寫入標準錯誤的字串。

## 範例

### \[JavaScript\]

以下範例會將訊息寫入標準錯誤。從批次檔執行巨集時，這很有用。

```javascript
editor.Stderr( "The file is empty.\r\n" );
```

## 版本

支援 EmEditor Professional v22.5 或之後的版本。
