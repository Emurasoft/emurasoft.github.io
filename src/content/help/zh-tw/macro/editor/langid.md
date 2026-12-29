# LangID 屬性 (Editor 物件)

檢索目前選取的語言 ID，即 Microsoft 指定的 [Locale IDs](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-lcid/a9eac961-e77d-41a6-90a5-ce1a8b0cdb9c)。

### \[JavaScript\]

```javascript
nID = editor.LangID;
```

### \[VBScript\]

```vbscript
nID = editor.LangID
```

## 範例

### \[JavaScript\]

以下範例會以 EmEditor 的語言顯示訊息。

```javascript
if( editor.LangID == 1041 ) {
	alert( "完了" );
}
else {
	alert( "Done!" );
}
```

## 版本

支援 EmEditor Professional 15.5 或之後的版本。
