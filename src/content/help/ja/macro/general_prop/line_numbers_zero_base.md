# LineNumbersZeroBase プロパティ (GeneralProp オブジェクト)

画面に表示する行番号と桁番号を 0 から始めるかどうかを指定します。マクロで使用する番号は変わりません。構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[0から始まる行、桁の番号を表示\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.LineNumbersZeroBase;
object.LineNumbersZeroBase = b;
```

### \[VBScript\]

```vbscript
b = object.LineNumbersZeroBase
object.LineNumbersZeroBase = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.General.LineNumbersZeroBase = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 26.1 以上で利用できます。
