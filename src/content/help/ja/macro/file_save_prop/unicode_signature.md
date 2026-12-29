# UnicodeSignature プロパティ (FileSaveProp オブジェクト)

UTF-8 または UTF-16 でファイルを保存する時に、Unicode サイン (BOM) を付けるかどうかを指定します。[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[Unicodeサイン(BOM)を付ける\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.UnicodeSignature;
object.UnicodeSignature = b;
```

### \[VBScript\]

```vbscript
b = object.UnicodeSignature
object.UnicodeSignature = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.UnicodeSignature = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
