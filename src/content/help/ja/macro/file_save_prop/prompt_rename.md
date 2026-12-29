# PromptRename プロパティ (FileSaveProp オブジェクト)

ファイルの名前を変更する時に、以前のファイルを削除する前にメッセージを表示するかどうかを指定します。[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の
\[名前を変更時、以前のファイルを削除で警告\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.PromptRename;
object.PromptRename = b;
```

### \[VBScript\]

```vbscript
b = object.PromptRename
object.PromptRename = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.PromptRename = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 13 以上で利用できます。
