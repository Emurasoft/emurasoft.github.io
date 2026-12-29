# PromptNull プロパティ (FileProp オブジェクト)

ファイルに Null 文字が含まれている場合に、メッセージを表示するかどうかを指定します。構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[Null文字を含むファイルで警告\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.PromptNull;
object.PromptNull = b;
```

### \[VBScript\]

```vbscript
b = object.PromptNull
object.PromptNull = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.File.PromptNull = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
