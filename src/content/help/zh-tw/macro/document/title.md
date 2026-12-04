# Title 屬性 (Document 對象)

檢索或設定文檔標題。標題可以包含由換行符符號分隔的長標題和短標題（\\n 或 Chr(10)）。

## 

### \[JavaScript\]

```javascript
strTitle = document.Title
document.Title = strTitle
```

### \[VBScript\]

```vbscript
strTitle = document.Title document.Title = strTitle
```

## 範例

### \[JavaScript\]

```javascript
document.Title = "This is a long title.\nShort title";
```

### \[VBScript\]

```vbscript
document.Title = "This is a long title." & Chr(10) & "Short title"
```

## 版本

支持 EmEditor Professional v21.8 或之後的版本。
