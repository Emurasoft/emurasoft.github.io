# NameUntitled プロパティ (FileSaveProp オブジェクト)

無題の文書の最初の行をファイル名として使用するかどうかを指定します。[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[自動的に無題の文書に名前を付ける\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.NameUntitled;
object.NameUntitled = b;
```

### \[VBScript\]

```vbscript
b = object.NameUntitled
object.NameUntitled = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.NameUntitled = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
