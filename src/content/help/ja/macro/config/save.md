# Save メソッド (Config オブジェクト)

構成の変更を保存します。

### \[JavaScript\]

```javascript
object.Save( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Save [ strName ]
```

## パラメーター

`strName`

オプションです。保存する構成名を指定します。省略する場合は構成名は変更されません。

## 解説

このメソッドを呼び出さないと、マクロの終了時に変更が失われます。`document.Config` は、使用するたびに保存されている設定を読み込みます。`cfg = document.Config;` のように、オブジェクトを変数に代入して使用してください。

## 例

### \[JavaScript\]

次の例では、現在の構成でタブの記号を表示するように設定し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
