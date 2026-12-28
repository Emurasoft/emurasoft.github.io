# Untitled 属性 (Document 对象)

检索标示文档是否无标题的标志。

### \[JavaScript\]

```javascript
b = document.Untitled;
```

### \[VBScript\]

```vbscript
b = document.Untitled
```

## 示例

### \[JavaScript\]

下面的示例在文档尚未保存为文件时显示一条消息。

```javascript
if( document.Untitled ) {
	alert( "This document is not a file yet." );
}
```

## 版本

支持 EmEditor Professional 16.0 或之后的版本。
