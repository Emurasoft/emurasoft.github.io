# DetectCharset プロパティ (FileProp オブジェクト)

HTML の charset= や XML の encoding= など、ファイルに書かれているエンコードを使用するかどうかを指定します。構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の
\[HTML/XMLのCharsetを検出\]
チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.DetectCharset;
object.DetectCharset = b;
```

### \[VBScript\]

```vbscript
b = object.DetectCharset
object.DetectCharset = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.File.DetectCharset = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
