# URLCharacters 属性 (LinkProp 对象)

与配置属性中 [**链接** 页面](../../dlg/properties/link/index) 上的 **识别这些字符** 文本框相对应。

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

## 备注

仅使用 ASCII 字符（U+0001 到 U+007F）；其他字符会被忽略。检索到的字符串还包括 [URLCharactersNotEnd](url_characters_not_end) 属性的字符。设置此属性时，不再包含在此属性中的字符会从 URLCharactersNotEnd 中删除，因此请在设置 URLCharactersNotEnd 之前设置此属性。

## 版本

支持 EmEditor 7.00 或之后的版本。
