# URLCharacters プロパティ (LinkProp オブジェクト)

構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の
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

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
