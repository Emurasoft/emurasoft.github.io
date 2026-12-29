# DetectUTF8 プロパティ (FileProp オブジェクト)

ファイルを開く時に、UTF-8 を自動的に検出するかどうかを指定します。構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[UTF-8を自動検出\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.DetectUTF8;
object.DetectUTF8 = b;
```

### \[VBScript\]

```vbscript
b = object.DetectUTF8
object.DetectUTF8 = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
