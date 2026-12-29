# ShowUserDefinedGuides プロパティ (MarkProp オブジェクト)

ユーザーが定義した縦線を表示するかどうかを指定します。構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[ユーザー定義ガイドを表示\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.ShowUserDefinedGuides;
object.ShowUserDefinedGuides = b;
```

### \[VBScript\]

```vbscript
b = object.ShowUserDefinedGuides
object.ShowUserDefinedGuides = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Mark.ShowUserDefinedGuides = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 14.2.0 以上で利用できます。
