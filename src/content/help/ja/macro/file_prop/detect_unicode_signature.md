# DetectUnicodeSignature プロパティ (FileProp オブジェクト)

ファイルの Unicode サイン (BOM) からエンコードを選択するかどうかを指定します。構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の
\[Unicodeサイン(BOM)を検出\] チェック
ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.DetectUnicodeSignature;
object.DetectUnicodeSignature = b;
```

### \[VBScript\]

```vbscript
b = object.DetectUnicodeSignature
object.DetectUnicodeSignature = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.File.DetectUnicodeSignature = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
