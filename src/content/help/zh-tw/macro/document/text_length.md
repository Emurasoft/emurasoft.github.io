# TextLength 屬性（Document 物件）

檢索文件文字的長度。若文件包含超過 0x7fffffff 個 UTF-16 字元，則此屬性會被截斷為該長度。

### \[JavaScript\]

```javascript
len = document.TextLength;
```

### \[VBScript\]

```vbscript
len = document.TextLength
```

## 備註

長度包含換行字元。CR+LF 會計算為兩個字元。

## 範例

### \[JavaScript\]

以下範例會顯示文件中的字元數。

```javascript
alert( document.TextLength );
```

## 版本

支援 EmEditor Professional 26.3 或之後的版本。
