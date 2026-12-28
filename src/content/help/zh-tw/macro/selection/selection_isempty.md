# IsEmpty 屬性 (Selection 物件)

表示活動點是否與錨點相同。

### \[JavaScript\]

```javascript
bEmpty = document.selection.IsEmpty;
```

### \[VBScript\]

```vbscript
bEmpty = document.selection.IsEmpty
```

## 範例

### \[JavaScript\]

以下範例會在沒有選取任何內容時，選取游標處的單字。

```javascript
if( document.selection.IsEmpty ) {
	document.selection.SelectWord();
}
```

## 版本

支援 EmEditor 4.00 或之後的版本。
