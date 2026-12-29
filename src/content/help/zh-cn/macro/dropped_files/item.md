# Item 属性 (DroppedFiles 集合)

检索指定索引下的被拖放的文件名。

### \[JavaScript\]

```javascript
str = DroppedFiles.Item( Index );
```

### \[VBScript\]

```vbscript
str = DroppedFiles.Item( Index )
```

## 参数

`Index`

把被拖放的文件索引指定为以 1 为基准的整数。

## 示例

### \[JavaScript\]

下面的示例打开拖放的文件中扩展名为 .txt 的文件。请在发生 **文件已拖放** 事件时运行此宏。

```javascript
for( i = 1; i <= DroppedFiles.Count; i++ ) {
	strFile = DroppedFiles.Item( i );
	if( /\.txt$/i.test( strFile ) ) {
		editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
	}
}
```

## 版本

支持 EmEditor 8.00 或之后的版本。
