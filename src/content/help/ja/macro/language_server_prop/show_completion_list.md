# ShowCompletionList プロパティ (LanguageServerProp オブジェクト)

入力中に、言語サーバーからの入力候補一覧を表示するかどうかを指定します。構成のプロパティの [\[言語サーバー\] ページ](../../dlg/properties/language_server/index) の \[入力候補一覧を表示する\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.ShowCompletionList;
object.ShowCompletionList = b;
```

### \[VBScript\]

```vbscript
b = object.ShowCompletionList
object.ShowCompletionList = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.LanguageServer.ShowCompletionList = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 23.1 以上で利用できます。
