# ScriptFullName 属性 (Window 对象)

检索当前运行的宏文件的完整路径以及文件名称。

### \[JavaScript\]

```javascript
str = ScriptFullName;
```

### \[VBScript\]

```vbscript
str = ScriptFullName
```

## 示例

### \[JavaScript\]

下面的示例显示正在运行的宏所在的文件夹。

```javascript
str = ScriptFullName;
alert( str.substr( 0, str.lastIndexOf( "\\" ) ) );
```

## 版本

支持 EmEditor 5.00 或之后的版本。
