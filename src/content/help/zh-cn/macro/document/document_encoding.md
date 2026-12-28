# Encoding 属性 (Document 对象)

检索或设置打开的文件的当前编码。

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

## 参数

`nEncoding`

从 **[编码常数](../const/const_encoding)** 中选择或指定任何用于 Windows 操作系统的代码页。不能设置自动检测编码，例如日语 (自动检测)。

## 示例

### \[JavaScript\]

下面的示例将编码更改为带签名 (BOM) 的 UTF-8，并保存文档。

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = true;
document.Save( document.FullName );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
