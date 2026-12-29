# UnicodeSignature プロパティ (Document オブジェクト)

次に保存する時に Unicode サイン (BOM) を付けるかどうかを取得、または設定します。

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

## 例

### \[JavaScript\]

次の例では、UTF-8 の文書に Unicode サイン (BOM) を追加します。

```javascript
if( document.Encoding == eeEncodingUTF8 ) {
	document.UnicodeSignature = true;
}
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
