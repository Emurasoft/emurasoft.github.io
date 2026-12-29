# Open 方法 (WebBar 物件)

開啟指定 URL 的網站。

### \[JavaScript\]

```javascript
WebBar.Open( sURL );
```

### \[VBScript\]

```vbscript
WebBar.Open sURL
```

## 參數

`sURL`

指定要顯示的 URL 字串。

## 範例

### \[JavaScript\]

以下範例會在網路上搜尋選取的文字。

```javascript
WebBar.Open( "https://www.bing.com/search?q=" + encodeURIComponent( document.selection.Text ) );
```

## 版本

支援 EmEditor Professional 版 23.0 或之後的版本。
