# NamedEntity プロパティ (FileSaveProp オブジェクト)

エンコードにない文字を、\&copy; のような HTML の名前で保存するかどうかを指定します。[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[名前による実体参照を使用する\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.NamedEntity;
object.NamedEntity = b;
```

### \[VBScript\]

```vbscript
b = object.NamedEntity
object.NamedEntity = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.NamedEntity = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
