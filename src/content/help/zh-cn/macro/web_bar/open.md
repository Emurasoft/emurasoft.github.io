# Open 方法 (WebBar 对象)

打开指定 URL 的网站。

### \[JavaScript\]

```javascript
WebBar.Open( sURL );
```

### \[VBScript\]

```vbscript
WebBar.Open sURL
```

## 参数

`sURL`

指定要显示的 URL 字符串。

## 示例

### \[JavaScript\]

下面的示例在网络上搜索所选文本。

```javascript
WebBar.Open( "https://www.bing.com/search?q=" + encodeURIComponent( document.selection.Text ) );
```

## 版本

支持 EmEditor Professional 版 23.0 或之后的版本。
