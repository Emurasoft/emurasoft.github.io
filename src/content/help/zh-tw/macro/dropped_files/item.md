# Item 屬性 (DroppedFiles 集合)

檢索指定索引下的被拖放的檔案名稱。

### \[JavaScript\]

```javascript
str = DroppedFiles.Item( Index );
```

### \[VBScript\]

```vbscript
str = DroppedFiles.Item( Index )
```

## 參數

`Index`

把被拖放的檔案索引指定為以 1 為基準的整數。

## 範例

### \[JavaScript\]

以下範例會開啟拖放的檔案中副檔名為 .txt 的檔案。請在「已拖放檔案」事件發生時執行。

```javascript
for( i = 1; i <= DroppedFiles.Count; i++ ) {
	strFile = DroppedFiles.Item( i );
	if( /\.txt$/i.test( strFile ) ) {
		editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
	}
}
```

## 版本

支援 EmEditor 8.00 或之後的版本。
