# URLCharacters プロパティ (LinkProp オブジェクト)

Web アドレスとメール アドレスに含めることができる文字を指定します。構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の
\[認識する文字\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
s = object.URLCharacters;
object.URLCharacters = s;
```

### \[VBScript\]

```vbscript
s = object.URLCharacters
object.URLCharacters = s
```

## 解説

ASCII 文字 (U+0001 から U+007F) だけが使用され、その他の文字は無視されます。取得される文字列には、[URLCharactersNotEnd](url_characters_not_end) プロパティの文字も含まれます。このプロパティを設定すると、このプロパティに含まれなくなった文字は URLCharactersNotEnd から削除されます。そのため、このプロパティは URLCharactersNotEnd より先に設定してください。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Link.URLCharacters = cfg.Link.URLCharacters + "|";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
