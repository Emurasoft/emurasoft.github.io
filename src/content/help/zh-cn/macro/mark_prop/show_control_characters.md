# ShowControlCharacters 属性 (MarkProp 对象)

指定是否显示控制字符。与配置属性中 [**段落标记** 页面](../../dlg/properties/marks/index) 上的 **显示控制字符** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.ShowControlCharacters;
object.ShowControlCharacters = b;
```

### \[VBScript\]

```vbscript
b = object.ShowControlCharacters
object.ShowControlCharacters = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Mark.ShowControlCharacters = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
