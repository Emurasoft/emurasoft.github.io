# LinkProp 对象

此对象包含配置属性的 [**链接**页面](../../dlg/properties/link/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Link`](../config/link) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`DBCharURL`](dbc_har_url) | 与配置属性中 [**链接** 页面](../../dlg/properties/link/index) 上的 **URI 以及电邮地址可以包括全角 Unicode 字符** 复选框相对应。 |
| [`DoubleClickOnly`](double_click_only) | 与配置属性中 [**链接** 页面](../../dlg/properties/link/index) 上的 **仅允许双击** 复选框相对应。 |
| [`KanaURL`](kana_url) | 与配置属性中 [**链接** 页面](../../dlg/properties/link/index) 上的 **URI 以及电邮地址可以包括半角 Unicode 字符** 复选框相对应。 |
| [`URLCharacters`](url_characters) | 与配置属性中 [**链接** 页面](../../dlg/properties/link/index) 上的 **识别这些字符** 文本框相对应。 |
| [`URLCharactersNotEnd`](url_characters_not_end) | 与配置属性中 [**链接** 页面](../../dlg/properties/link/index) 上的 **末尾不允许的字符** 文本框相对应。 |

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
