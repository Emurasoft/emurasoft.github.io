# GetUnicodeName 方法 (Editor 物件)

檢索指定字元或字串的 Unicode 名。

### \[JavaScript\]

```javascript
strName = editor.GetUnicodeName( strChar );
```

### \[VBScript\]

```vbscript
strName = editor.GetUnicodeName( strChar )
```

## 參數

`strChar`

指定來源字元或字串。

## 返回值

返回值是指定的字元或字串的 Unicode 名。

## 範例

### \[JavaScript\]

以下範例會顯示「A」的 Unicode 名稱。

```javascript
alert( editor.GetUnicodeName( "A" ) );
```

## 版本

支援 EmEditor Professional v19.1 或之後的版本。
