# ShowPage 属性 (GeneralProp 对象)

指定是否显示每个打印页的结束位置和页码。与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **显示页码** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.ShowPage;
object.ShowPage = b;
```

### \[VBScript\]

```vbscript
b = object.ShowPage
object.ShowPage = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.General.ShowPage = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
