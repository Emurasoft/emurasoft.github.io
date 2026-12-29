# DrawSeparatingLines プロパティ (PrintProp オブジェクト)

ヘッダーおよびフッターと本文の間に、区切り線を引くかどうかを指定します。構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の
\[区切り線を引く\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.DrawSeparatingLines;
object.DrawSeparatingLines = b;
```

### \[VBScript\]

```vbscript
b = object.DrawSeparatingLines
object.DrawSeparatingLines = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Print.DrawSeparatingLines = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
