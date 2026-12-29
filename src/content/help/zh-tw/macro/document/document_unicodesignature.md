# UnicodeSignature 屬性 (Document 物件)

檢索或設定旗標來表示 EmEditor 是否應新增 Unicode 簽章 (BOM) 當下次儲存該文件時。

### \[JavaScript\]

```javascript
bUnicodeSignature = document.UnicodeSignature;
document.UnicodeSignature = bUnicodeSignature;
```

### \[VBScript\]

```vbscript
bUnicodeSignature = document.UnicodeSignature
document.UnicodeSignature = bUnicodeSignature
```

## 範例

### \[JavaScript\]

以下範例會在 UTF-8 文件中加上簽名 (BOM)。

```javascript
if( document.Encoding == eeEncodingUTF8 ) {
	document.UnicodeSignature = true;
}
```

## 版本

支援 EmEditor 4.00 或之後的版本。
