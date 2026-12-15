# Track 方法 (PopupMenu 对象)

显示弹出菜单，检索所选菜单项的标识符。

### \[JavaScript\]

```javascript
id = popupmenu.Track( [flags] );
```

### \[VBScript\]

```vbscript
id = popupmenu.Track( [flags] )
```

## 参数

`flags`

可选。指定菜单要显示的位置。能指定下列值。如果不指定，弹出菜单会在当前光标位置处显示。

|     |     |
| --- | --- |
| eePosMouse | 在当前鼠标指针位置处显示弹出菜单。 |

## 返回值

返回所选菜单项目的标识符，如果未选择任何项目，则返回 0。

## 版本

支持 EmEditor 5.00 或之后的版本。
