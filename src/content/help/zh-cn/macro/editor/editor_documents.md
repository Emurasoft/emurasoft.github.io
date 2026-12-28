# Documents 属性 (Editor 对象)

为当前打开的文档，检索 [Documents 集合](../documents/index)。

### \[JavaScript\]

```javascript
docs = editor.Documents;
```

### \[VBScript\]

```vbscript
Set docs = editor.Documents
```

## 示例

### \[JavaScript\]

下面的示例显示群组中所有文档的名称。

```javascript
str = "";
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	str += docs.Item( i ).Name + "\r\n";
}
alert( str );
```

## 版本

支持 EmEditor 5.00 或之后的版本。
