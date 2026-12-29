# FontItem オブジェクト

このオブジェクトは、日本語など、フォント分類の 1 つに設定されているフォントを表します。取得するには、[`FontList` コレクション](../font_list/index)を使用します。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Bold`](bold) | フォントを太字にするかどうかを指定します。 |
| [`Italic`](italic) | フォントを斜体にするかどうかを指定します。 |
| [`Name`](name) | 「Consolas」など、フォントの名前を指定します。 |
| [`Script`](script) | フォントの文字セットを指定します。 |
| [`Size`](size) | フォントのサイズをポイント単位で指定します。10.5 のように、0.5 ポイント刻みでも指定できます。 |

## 例

### \[JavaScript\]

次の例では、現在の構成の標準フォントの名前とサイズを表示します。

```javascript
ft = document.Config.Font.DisplayList.Item( eeFontNormal );
alert( ft.Name + ", " + ft.Size );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
bold
italic
name
script
size
```
