# ShowPage プロパティ (GeneralProp オブジェクト)

印刷する各ページの終わりの位置と、ページ番号を表示するかどうかを指定します。構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[ページ番号を表示\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.ShowPage;
object.ShowPage = b;
```

### \[VBScript\]

```vbscript
b = object.ShowPage
object.ShowPage = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.General.ShowPage = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
