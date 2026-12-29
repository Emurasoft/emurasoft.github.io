# Quit 方法 (Window 物件)

終止執行巨集。

### \[JavaScript\]

```javascript
Quit();
```

### \[VBScript\]

```vbscript
Quit
```

## 範例

### \[JavaScript\]

以下範例會在沒有選取任何內容時結束巨集。

```javascript
if( document.selection.IsEmpty ) {
	Quit();
}
alert( document.selection.Text );
```

## 版本

支援 EmEditor 5.00 或之後的版本。
