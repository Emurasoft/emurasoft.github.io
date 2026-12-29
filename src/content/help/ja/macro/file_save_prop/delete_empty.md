# DeleteEmpty プロパティ (FileSaveProp オブジェクト)

空の文書を保存した時に、ファイルを削除するかどうかを指定します。[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の
\[保存時、空のファイルは削除\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.DeleteEmpty;
object.DeleteEmpty = b;
```

### \[VBScript\]

```vbscript
b = object.DeleteEmpty
object.DeleteEmpty = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.DeleteEmpty = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
