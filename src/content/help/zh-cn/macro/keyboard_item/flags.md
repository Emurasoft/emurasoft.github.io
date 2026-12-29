# Flags 属性 (KeyboardItem 对象)

指定需要按住的键（例如 Ctrl 和 Shift），以及 `Key` 是否为虚拟键码。

### \[JavaScript\]

```javascript
n = item.Flags;
item.Flags = n;
```

### \[VBScript\]

```vbscript
n = item.Flags
item.Flags = n
```

## 参数

`n`

从下列值中选择。

|     |     |
| --- | --- |
| eeVirtualKey | 指定对象的 Key 成员是一个虚拟键代码。如果这个标志没有指定，那么对象的 Key 成员被假定为指定一个字符代码。 |
| eeShift | 指定按下加速键时必须同时按下 SHIFT 键。 |
| eeCtrl | 指定按下加速键时必须同时按下 CTRL 键。 |
| eeAlt | 指定按下加速键时必须同时按下 ALT 键。 |

## 示例

### \[JavaScript\]

下面的示例显示使用 Alt 键的快捷键的数量。

```javascript
list = document.Config.Keyboard.List;
n = 0;
for( i = 1; i <= list.Count; i++ ) {
	if( list.Item( i ).Flags & eeAlt ) {
		n++;
	}
}
alert( n );
```

## 版本

支持 EmEditor 7.00 或之后的版本。
