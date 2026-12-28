# ScriptFullName 屬性 (Window 物件)

檢索目前執行的巨集檔案的完整路徑以及檔案名稱。

### \[JavaScript\]

```javascript
str = ScriptFullName;
```

### \[VBScript\]

```vbscript
str = ScriptFullName
```

## 範例

### \[JavaScript\]

以下範例會顯示執行中的巨集所在的資料夾。

```javascript
str = ScriptFullName;
alert( str.substr( 0, str.lastIndexOf( "\\" ) ) );
```

## 版本

支援 EmEditor 5.00 或之後的版本。
