# TabsAsSpaces プロパティ (FileSaveProp オブジェクト)

ファイルを保存する時に、タブを空白に変換するかどうかを指定します。[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の
\[保存時、タブをスペースに変換\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.TabsAsSpaces;
object.TabsAsSpaces = b;
```

### \[VBScript\]

```vbscript
b = object.TabsAsSpaces
object.TabsAsSpaces = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.TabsAsSpaces = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
