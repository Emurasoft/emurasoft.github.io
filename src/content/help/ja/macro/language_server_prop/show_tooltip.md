# ShowTooltip プロパティ (LanguageServerProp オブジェクト)

マウス ポインターを単語の上に置いた時に、言語サーバーからのツール チップを表示するかどうかを指定します。構成のプロパティの [\[言語サーバー\] ページ](../../dlg/properties/language_server/index) の \[ポイントした時、ツール チップを表示する\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.ShowTooltip;
object.ShowTooltip = b;
```

### \[VBScript\]

```vbscript
b = object.ShowTooltip
object.ShowTooltip = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.LanguageServer.ShowTooltip = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 23.0 以上で利用できます。
