# AllowControlCharacter プロパティ (GeneralProp オブジェクト)

ショートカット キーとして割り当てられていない場合に、Ctrl キーと英字キーで制御文字を入力できるようにするかどうかを指定します。構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の
\[制御文字の入力を許可\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.AllowControlCharacter;
object.AllowControlCharacter = b;
```

### \[VBScript\]

```vbscript
b = object.AllowControlCharacter
object.AllowControlCharacter = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.General.AllowControlCharacter = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
