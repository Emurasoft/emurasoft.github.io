# LangID プロパティ (Editor オブジェクト)

現在選択されている言語 ID を取得します。 [Locale IDs Assigned by Microsoft](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-lcid/a9eac961-e77d-41a6-90a5-ce1a8b0cdb9c) で定義されている ID のいずれかになります。

### \[JavaScript\]

```javascript
nID = editor.LangID;
```

### \[VBScript\]

```vbscript
nID = editor.LangID
```

## 例

### \[JavaScript\]

次の例では、EmEditor の表示言語でメッセージを表示します。

```javascript
if( editor.LangID == 1041 ) {
	alert( "完了" );
}
else {
	alert( "Done!" );
}
```

## バージョン

EmEditor Professional Version 15.5 以上で利用できます。
