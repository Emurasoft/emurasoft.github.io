# URLCharactersNotEnd 属性 (LinkProp 对象)

指定网址或电子邮件地址的末尾不允许使用的字符。与配置属性中 [**链接** 页面](../../dlg/properties/link/index) 上的 **末尾不允许的字符** 文本框相对应。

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

## 备注

仅使用 ASCII 字符（U+0001 到 U+007F）；其他字符会被忽略。此属性中指定的字符也会被添加到 [URLCharacters](url_characters) 属性中。

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Link.URLCharactersNotEnd = ".,;:!?";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
