# Interval プロパティ (AutoSaveProp オブジェクト)

文書を自動的に保存する間隔を、分単位で指定します。構成のプロパティの [\[自動保存\] ページ](../../dlg/properties/autosave/index) の \[分ごと\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
n = object.Interval;
object.Interval = n;
```

### \[VBScript\]

```vbscript
n = object.Interval
object.Interval = n
```

## パラメーター

`n`

間隔を分単位で指定します。0 の場合、3 秒ごとに文書を保存します。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.AutoSave.Interval = 10;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
