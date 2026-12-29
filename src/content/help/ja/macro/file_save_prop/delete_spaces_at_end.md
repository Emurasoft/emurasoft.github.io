# DeleteSpacesAtEnd プロパティ (FileSaveProp オブジェクト)

ファイルを保存するたびに、行末の空白を削除するかどうかを指定します。[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の
\[行末の空白を削除\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.DeleteSpacesAtEnd;
object.DeleteSpacesAtEnd = b;
```

### \[VBScript\]

```vbscript
b = object.DeleteSpacesAtEnd
object.DeleteSpacesAtEnd = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
