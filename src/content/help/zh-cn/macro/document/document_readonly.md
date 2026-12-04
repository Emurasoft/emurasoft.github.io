# ReadOnly 属性 (Document 对象)

检索或设置文档是否为只读。

## 

### \[JavaScript\]

```javascript
bReadOnly = document.ReadOnly;
document.ReadOnly = bReadOnly;
```

### \[VBScript\]

```vbscript
bReadOnly = document.ReadOnly
document.ReadOnly = bReadOnly
```

## 示例

### \[JavaScript\]

```javascript
if( document.ReadOnly )  alert( "The document is read-only" );
else  alert( "The document is not read-only." );
```

### \[VBScript\]

```vbscript
If document.ReadOnly Then
alert( "The document is read-only" )
Else
alert( "The document is not read-only." )
End If
```

## 版本

支持 EmEditor 4.00 或之後的版本。
