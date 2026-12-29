# DetectCSV プロパティ (FileProp オブジェクト)

ファイルが 1 番目の CSV フォーマットの場合に、その CSV モードで開くかどうかを指定します。構成のプロパティの [\[ファイル\] ページ](../../dlg/properties/file/index) の \[検出するCSV\] リスト ボックスの 1 番目の CSV フォーマットに相当します。

### \[JavaScript\]

```javascript
b = object.DetectCSV;
object.DetectCSV = b;
```

### \[VBScript\]

```vbscript
b = object.DetectCSV
object.DetectCSV = b
```

## 解説

このプロパティは、\[カスタマイズ\] ダイアログ ボックスの [\[CSVフォーマット\] ページ](../../dlg/customize/csv/index)で定義されている 1 番目の CSV フォーマットに適用されます。既定では、1 番目の CSV フォーマットは \[カンマ区切り\] です。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.File.DetectCSV = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 9.00 以上で利用できます。
