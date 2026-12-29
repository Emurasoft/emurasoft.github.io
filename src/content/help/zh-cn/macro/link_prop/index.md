# LinkProp 对象

此对象包含配置属性的 [**链接**页面](../../dlg/properties/link/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Link`](../config/link) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`DBCharURL`](dbc_har_url) | 指定是否允许网址和电子邮件地址包含全角字符。 |
| [`DoubleClickOnly`](double_click_only) | 指定是否禁止通过单击打开链接和其他活动字符串。 |
| [`KanaURL`](kana_url) | 指定是否允许网址和电子邮件地址包含 ASCII 以外的半角字符，例如半角片假名。 |
| [`URLCharacters`](url_characters) | 指定网址和电子邮件地址可以包含的字符。 |
| [`URLCharactersNotEnd`](url_characters_not_end) | 指定网址或电子邮件地址的末尾不允许使用的字符。 |

## 示例

### \[JavaScript\]

下面的示例将打开链接的方式设置为必须双击。

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
dbc_har_url
double_click_only
kana_url
url_characters
url_characters_not_end
```
