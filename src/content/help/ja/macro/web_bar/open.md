# Open プロパティ (WebBar オブジェクト)

指定する URL の Webサイトを開きます。

### \[JavaScript\]

```javascript
WebBar.Open( sURL );
```

### \[VBScript\]

```vbscript
WebBar.Open sURL
```

## パラメーター

`sURL`

表示する URL 文字列を指定します。

## 例

### \[JavaScript\]

次の例では、選択した文字列を Web で検索します。

```javascript
WebBar.Open( "https://www.bing.com/search?q=" + encodeURIComponent( document.selection.Text ) );
```

## バージョン

EmEditor Professional Version 23.0 以上で利用できます。
