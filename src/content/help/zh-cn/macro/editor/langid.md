# LangID 属性 (Editor 对象)

检索当前所选的语言 ID，即微软指定的 [Locale IDs](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-lcid/a9eac961-e77d-41a6-90a5-ce1a8b0cdb9c)。

### \[JavaScript\]

```javascript
nID = editor.LangID;
```

### \[VBScript\]

```vbscript
nID = editor.LangID
```

## 示例

### \[JavaScript\]

下面的示例使用 EmEditor 的界面语言显示一条消息。

```javascript
if( editor.LangID == 1041 ) {
	alert( "完了" );
}
else {
	alert( "Done!" );
}
```

## 版本

支持 EmEditor Professional 15.5 或之后的版本。
