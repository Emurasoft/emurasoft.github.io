# ShowLineNumbers プロパティ (PrintProp オブジェクト)

行番号を印刷するかどうかを指定します。構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の
\[行番号を印刷\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.ShowLineNumbers;
object.ShowLineNumbers = b;
```

### \[VBScript\]

```vbscript
b = object.ShowLineNumbers
object.ShowLineNumbers = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Print.ShowLineNumbers = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
