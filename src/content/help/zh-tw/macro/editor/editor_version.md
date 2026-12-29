# Version 屬性 (Editor 物件)

檢索表示目前 EmEditor 版本的字串。

### \[JavaScript\]

```javascript
strVersion = editor.Version;
```

### \[VBScript\]

```vbscript
strVersion = editor.Version
```

## 備註

值是字串，例如 "26.5.3"。若要與數字比較，請使用 `parseInt( editor.Version, 10 )`。

## 範例

### \[JavaScript\]

以下範例會在 EmEditor 的版本低於 26 時顯示訊息。

```javascript
if( parseInt( editor.Version, 10 ) < 26 ) {
	alert( "Please update EmEditor." );
}
```

## 版本

支援 EmEditor 4.00 或之後的版本。
