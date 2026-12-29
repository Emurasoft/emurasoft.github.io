# Type 属性 (LanguageServerProp 对象)

指定 EmEditor 使用哪个语言服务器。与**文档类型**下拉列表框相对应，该列表框在在配置属性对话框中的[**语言服务器**页面](../../dlg/properties/language_server/index)上。

### \[JavaScript\]

```javascript
type = object.Type;
object.Type = type;
```

### \[VBScript\]

```vbscript
type = object.Type
object.Type = type
```

## 备注

Type 属性应该是以下值之一。

|     |     |
| --- | --- |
| eeTypeCSS | CSS |
| eeTypeCpp | C++ |
| eeTypeHTML | HTML |
| eeTypeJS | JavaScript |
| eeTypeJSON | JSON |
| eeTypePerl | Perl |
| eeTypePython | Python |

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.LanguageServer.Type = eeTypeJS;
cfg.Save();
```

## 版本

支持 EmEditor Professional 版 23.0 或之后的版本。
