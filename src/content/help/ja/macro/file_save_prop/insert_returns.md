# InsertReturns プロパティ (FileSaveProp オブジェクト)

ファイルを保存する時に、行の折り返し位置に改行コードを挿入するかどうかを指定します。[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[保存時、改行コードを挿入\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.InsertReturns;
object.InsertReturns = b;
```

### \[VBScript\]

```vbscript
b = object.InsertReturns
object.InsertReturns = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.InsertReturns = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
