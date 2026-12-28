# NewlineCode 屬性 (Document 物件)

檢索文件的目前的新行字元碼。

### \[JavaScript\]

```javascript
nNewlineCode = document.NewlineCode;
```

### \[VBScript\]

```vbscript
nNewlineCode = document.NewlineCode
```

## 參數

`nNewlineCode`

返回下列其中一個值。

|     |     |
| --- | --- |
| eeCrAndLf | CR+LF |
| eeCrOnly | 僅 CR |
| eeLfOnly | 僅 LF |
| eeNewlineMixed | 混合 |

## 範例

### \[JavaScript\]

以下範例會在文件包含不同的換行字元時顯示訊息。

```javascript
if( document.NewlineCode == eeNewlineMixed ) {
	alert( "Different newline characters" );
}
```

## 版本

支援 EmEditor Professional 17.6 或之後的版本。
