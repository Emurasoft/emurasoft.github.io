# Item 属性 (KeyboardList 集合)

为指定索引检索 [KeyboardItem 对象](../keyboard_item/index)。

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 参数

`Index`

把项目的索引指定为以 1 为基准的整数。

## 示例

### \[JavaScript\]

下面的示例显示分配给 **保存** 命令的快捷键数量。

```javascript
list = document.Config.Keyboard.List;
n = 0;
for( i = 1; i <= list.Count; i++ ) {
	if( list.Item( i ).Command == 4099 ) {
		n++;
	}
}
alert( n );
```

## 版本

支持 EmEditor 7.00 或之后的版本。
