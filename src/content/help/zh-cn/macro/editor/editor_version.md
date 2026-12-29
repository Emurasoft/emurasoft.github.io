# Version 属性 (Editor 对象)

检索表示当前 EmEditor 版本的字符串。

### \[JavaScript\]

```javascript
strVersion = editor.Version;
```

### \[VBScript\]

```vbscript
strVersion = editor.Version
```

## 备注

该值是字符串，例如 "26.5.3"。要与数字进行比较，请使用 `parseInt( editor.Version, 10 )`。

## 示例

### \[JavaScript\]

下面的示例在 EmEditor 的版本低于 26 时显示一条消息。

```javascript
if( parseInt( editor.Version, 10 ) < 26 ) {
	alert( "Please update EmEditor." );
}
```

## 版本

支持 EmEditor 4.00 或之后的版本。
