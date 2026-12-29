# Key 属性 (KeyboardItem 对象)

用虚拟键码或字符代码指定按键。

### \[JavaScript\]

```javascript
key = item.Key;
item.Key = key;
```

### \[VBScript\]

```vbscript
key = item.Key
item.Key = key
```

## 备注

大多数快捷键使用[虚拟键码](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)，例如 F1 为 0x70，A 为 0x41，1 为 0x31。在这种情况下，[`Flags` 属性](flags)包含 eeVirtualKey。

## 示例

### \[JavaScript\]

下面的示例查找分配给 F5 键的命令。0x74 是 F5 的虚拟键码。

```javascript
list = document.Config.Keyboard.List;
for( i = 1; i <= list.Count; i++ ) {
	item = list.Item( i );
	if( item.Key == 0x74 && item.Flags == eeVirtualKey ) {
		alert( item.Command );
	}
}
```

## 版本

支持 EmEditor 7.00 或之后的版本。
