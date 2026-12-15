# URLCharactersNotEnd プロパティ (LinkProp オブジェクト)

設定のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index) の \[最後に認識されない文字\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
s = object.URLCharactersNotEnd;
object.URLCharactersNotEnd = s;
```

### \[VBScript\]

```vbscript
s = object.URLCharactersNotEnd
object.URLCharactersNotEnd = s
```

## 解説

ASCII 文字 (U+0001 から U+007F) だけが使用され、その他の文字は無視されます。このプロパティで指定した文字は、[URLCharacters](url_characters) プロパティにも追加されます。

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
