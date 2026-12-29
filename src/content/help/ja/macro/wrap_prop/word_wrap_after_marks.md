# WordWrapAfterMarks プロパティ (WrapProp オブジェクト)

記号の後でも行を折り返すことができるようにするかどうかを指定します。構成のプロパティの [\[禁則文字\] ページ](../../dlg/properties/wrap/index) の
\[記号の後の折り返しを有効にする\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.WordWrapAfterMarks;
object.WordWrapAfterMarks = b;
```

### \[VBScript\]

```vbscript
b = object.WordWrapAfterMarks
object.WordWrapAfterMarks = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Wrap.WordWrapAfterMarks = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
