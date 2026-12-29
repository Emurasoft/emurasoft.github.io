# AlwaysEnabled プロパティ (FileSaveProp オブジェクト)

文書が変更されていない場合でも、\[上書き保存\] コマンドを使用できるようにするかどうかを指定します。[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[変更がなくても保存を有効\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.AlwaysEnabled;
object.AlwaysEnabled = b;
```

### \[VBScript\]

```vbscript
b = object.AlwaysEnabled
object.AlwaysEnabled = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.AlwaysEnabled = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
