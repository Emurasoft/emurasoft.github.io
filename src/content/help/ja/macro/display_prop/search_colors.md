# SearchColors プロパティ (DisplayProp オブジェクト)

最近検索した文字列のうち、いくつを異なる色で強調表示するかを指定します。構成のプロパティの [\[表示\] ページ](../../dlg/properties/display/index) の \[検索色\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
n = object.SearchColors;
object.SearchColors = n;
```

### \[VBScript\]

```vbscript
n = object.SearchColors
object.SearchColors = n
```

## 解説

値は 0 から 30 まで指定できます。この範囲外の値を指定するとエラーが発生します。このプロパティを設定すると、[SearchList](search_list) コレクションのアイテムの数も変わります。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Display.SearchColors = 8;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
