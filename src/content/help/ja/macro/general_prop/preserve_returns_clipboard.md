# PreserveReturnsClipboard プロパティ (GeneralProp オブジェクト)

文字列をコピーして貼り付ける時に、改行コードをそのまま保持するかどうかを指定します。構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[クリップボードで改行コードを保持\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.PreserveReturnsClipboard;
object.PreserveReturnsClipboard = b;
```

### \[VBScript\]

```vbscript
b = object.PreserveReturnsClipboard
object.PreserveReturnsClipboard = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.General.PreserveReturnsClipboard = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
