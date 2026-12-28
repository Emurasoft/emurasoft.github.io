# Encoding プロパティ (Document オブジェクト)

開いているファイルの現在のエンコードを取得、または設定します。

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

## パラメーター

`nEncoding`

[エンコード定数](../const/const_encoding) から選択するか、または Windows
で使用されるコード ページを指定します。日本語 (自動選択) のような自動選択のエンコードは設定できません。

## 例

### \[JavaScript\]

次の例では、エンコードを Unicode サイン (BOM) 付きの UTF-8 に変更し、文書を保存します。

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = true;
document.Save( document.FullName );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
