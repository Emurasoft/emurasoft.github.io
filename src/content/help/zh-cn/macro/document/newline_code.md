# NewlineCode 属性 (Document 对象)

检索文档的当前换行字符码。

### \[JavaScript\]

```javascript
nNewlineCode = document.NewlineCode;
```

### \[VBScript\]

```vbscript
nNewlineCode = document.NewlineCode
```

## 参数

`nNewlineCode`

返回下列其中一个值。

|     |     |
| --- | --- |
| eeCrAndLf | CR+LF |
| eeCrOnly | 仅 CR |
| eeLfOnly | 仅 LF |
| eeNewlineMixed | 混合 |

## 示例

### \[JavaScript\]

下面的示例在文档包含不同的换行符时显示一条消息。

```javascript
if( document.NewlineCode == eeNewlineMixed ) {
	alert( "Different newline characters" );
}
```

## 版本

支持 EmEditor Professional 17.6 或之后的版本。
