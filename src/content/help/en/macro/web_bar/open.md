# Open Method (WebBar Object)

Opens a web site of the specified URL.

### \[JavaScript\]

```javascript
WebBar.Open( sURL );
```

### \[VBScript\]

```vbscript
WebBar.Open sURL
```

## Parameters

`sURL`

Specifies the URL string to be displayed.

## Examples

### \[JavaScript\]

The following example searches the web for the selected text.

```javascript
WebBar.Open( "https://www.bing.com/search?q=" + encodeURIComponent( document.selection.Text ) );
```

## Version

Supported on EmEditor Professional Version 23.0 or later.
