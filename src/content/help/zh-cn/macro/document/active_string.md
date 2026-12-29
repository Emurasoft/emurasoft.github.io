# ActiveString 属性 (Document 对象)

在鼠标悬停处检索活动字符串。

### \[JavaScript\]

```javascript
document.ActiveString;
```

### \[VBScript\]

```vbscript
document.ActiveString
```

## 备注

请在 EmEditor 为活动字符串（例如链接）运行的宏中使用此属性。要为活动字符串指定宏，请使用配置属性的 [**链接** 页面](../../dlg/properties/link/index)。

## 示例

### \[JavaScript\]

下面的示例在工具提示中显示活动字符串的长度。

```javascript
str = document.ActiveString;
ShowTip( str.length + " characters", eeShowTipActiveString );
```

## 版本

支持 EmEditor Professional 16.9 或之后的版本。
