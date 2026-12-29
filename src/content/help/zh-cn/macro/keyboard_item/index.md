# KeyboardItem 对象

此对象是配置的一个快捷键。要获取此对象，请使用 [`KeyboardList` 集合](../keyboard_list/index)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Command`](command) | 指定命令 ID。 |
| [`Flags`](flags) | 指定需要按住的键（例如 Ctrl 和 Shift），以及 `Key` 是否为虚拟键码。 |
| [`Key`](key) | 用虚拟键码或字符代码指定按键。 |

## 示例

### \[JavaScript\]

下面的示例显示第一个快捷键的按键和命令 ID。

```javascript
item = document.Config.Keyboard.List.Item( 1 );
alert( item.Key + ", " + item.Command );
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
command
flags
key
```
