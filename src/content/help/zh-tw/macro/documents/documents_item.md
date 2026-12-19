# Item 屬性 (Documents 集合)

為指定索引的文件檢索文件對象。

### \[JavaScript\]

```javascript
doc = editor.Documents.Item( Index );
```

### \[VBScript\]

```vbscript
Set doc = editor.Documents.Item( Index )
```

## 參數

`Index`

指定以 1 為基準的整數為文件的索引。

## 範例

### \[JavaScript\]

```javascript
alert( "Full Name for the first document: " + editor.Documents.Item(1).FullName );
```

### \[VBScript\]

```vbscript
alert "Full Name for the first document: " & editor.Documents.Item(1).FullName
```

## 版本

支援 EmEditor 5.00 或之後的版本。
