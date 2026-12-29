# NumericEntity プロパティ (FileSaveProp オブジェクト)

エンコードにない文字を、\&\#10070; のような番号で保存するかどうかを指定します。[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の
\[Unicode文字をHTML/XMLの文字参照として保存\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.NumericEntity;
object.NumericEntity = b;
```

### \[VBScript\]

```vbscript
b = object.NumericEntity
object.NumericEntity = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.NumericEntity = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
