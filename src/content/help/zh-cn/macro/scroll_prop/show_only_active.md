# ShowOnlyActive 属性 (ScrollProp 对象)

指定是否只在拆分窗口的活动窗格中显示滚动条。与配置属性中 [**滚动** 页面](../../dlg/properties/scroll/index) 上的 **只在活动窗格中显示滚动条** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.ShowOnlyActive;
object.ShowOnlyActive = b;
```

### \[VBScript\]

```vbscript
b = object.ShowOnlyActive
object.ShowOnlyActive = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Scroll.ShowOnlyActive = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
