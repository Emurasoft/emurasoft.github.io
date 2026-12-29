# Remove 方法 (KeyboardList 集合)

删除快捷键。

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## 参数

`Index`

指定以 1 为基准的整数为项目的索引。

## 示例

### \[JavaScript\]

下面的示例删除快捷键 Ctrl+Shift+F11。由于删除一个项目后，其后各项目的编号会改变，因此循环从末尾开始。

```javascript
cfg = document.Config;
list = cfg.Keyboard.List;
for( i = list.Count; i >= 1; i-- ) {
	item = list.Item( i );
	if( item.Key == 0x7A && item.Flags == ( eeVirtualKey | eeCtrl | eeShift ) ) {
		list.Remove( i );
	}
}
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
