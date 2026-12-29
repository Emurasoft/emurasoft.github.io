# PromptUnicode プロパティ (FileSaveProp オブジェクト)

エンコードにない文字が文書に含まれている場合に、メッセージを表示するかどうかを指定します。[\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の
\[Unicode文字をシステム既定エンコード保存で警告\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.PromptUnicode;
object.PromptUnicode = b;
```

### \[VBScript\]

```vbscript
b = object.PromptUnicode
object.PromptUnicode = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.FileSave.PromptUnicode = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
