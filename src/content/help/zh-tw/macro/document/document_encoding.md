# Encoding 屬性 (Document 物件)

檢索或設定開啟的檔案的目前編碼。

### \[JavaScript\]

```javascript
nEncoding = document.Encoding;
document.Encoding = nEncoding;
```

### \[VBScript\]

```vbscript
nEncoding = document.Encoding
document.Encoding = nEncoding
```

## 參數

`nEncoding`

從 **[編碼常數](../const/const_encoding)** 中選擇或指定任何用於 Windows 操作系統的代碼頁。無法設定自動偵測的編碼，例如日文 (自動選擇)。

## 範例

### \[JavaScript\]

以下範例會將編碼變更為帶簽名 (BOM) 的 UTF-8，並儲存文件。

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = true;
document.Save( document.FullName );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
