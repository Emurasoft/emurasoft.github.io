# Documents 屬性 (Editor 物件)

為目前開啟的文件，檢索 [Documents 集合](../documents/index)。

### \[JavaScript\]

```javascript
docs = editor.Documents;
```

### \[VBScript\]

```vbscript
Set docs = editor.Documents
```

## 範例

### \[JavaScript\]

以下範例會顯示群組中所有文件的名稱。

```javascript
str = "";
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	str += docs.Item( i ).Name + "\r\n";
}
alert( str );
```

## 版本

支援 EmEditor 5.00 或之後的版本。
