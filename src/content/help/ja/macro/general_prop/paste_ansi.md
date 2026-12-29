# PasteAnsi プロパティ (GeneralProp オブジェクト)

文字列を、Unicode ではなく、常にシステム既定エンコードで貼り付けるかどうかを指定します。構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の
\[常にシステム既定エンコードで貼り付け\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.PasteAnsi;
object.PasteAnsi = b;
```

### \[VBScript\]

```vbscript
b = object.PasteAnsi
object.PasteAnsi = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.General.PasteAnsi = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
