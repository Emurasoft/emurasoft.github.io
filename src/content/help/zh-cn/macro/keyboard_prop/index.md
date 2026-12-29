# KeyboardProp 对象

此对象包含配置属性的 [**键盘**页面](../../dlg/properties/keyboard/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Keyboard`](../config/keyboard) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`List`](list) | 检索 [`KeyboardList` 集合](../keyboard_list/index)。 |

## 示例

### \[JavaScript\]

下面的示例将 Ctrl+Shift+F11 分配给 **另存为** 命令。

```javascript
cfg = document.Config;
cfg.Keyboard.List.Add( 0x7A, eeVirtualKey | eeCtrl | eeShift, 4100 );
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
list
```
