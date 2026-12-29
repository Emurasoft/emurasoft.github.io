# UnicodeSignature 属性 (Document 对象)

检索或设置标志来表示 EmEditor 是否应添加 Unicode 签名 (BOM) 当下次保存该文档时。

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

## 示例

### \[JavaScript\]

下面的示例为 UTF-8 文档添加签名 (BOM)。

```javascript
if( document.Encoding == eeEncodingUTF8 ) {
	document.UnicodeSignature = true;
}
```

## 版本

支持 EmEditor 4.00 或之后的版本。
