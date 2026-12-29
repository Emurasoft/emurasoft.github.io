# OpenIME プロパティ (GeneralProp オブジェクト)

EmEditor の起動時に、かな漢字変換 (IME) をオンにするかどうかを指定します。構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[かな漢字変換を起動\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.OpenIME;
object.OpenIME = b;
```

### \[VBScript\]

```vbscript
b = object.OpenIME
object.OpenIME = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.General.OpenIME = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
