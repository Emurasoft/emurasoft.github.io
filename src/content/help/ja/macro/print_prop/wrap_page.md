# WrapPage プロパティ (PrintProp オブジェクト)

印刷する時に、行を用紙の幅で折り返すかどうかを指定します。構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の
\[印刷時ページの右端で折り返す\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.WrapPage;
object.WrapPage = b;
```

### \[VBScript\]

```vbscript
b = object.WrapPage
object.WrapPage = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Print.WrapPage = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
