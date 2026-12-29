# TextLength 屬性（Selection 物件）

檢索所選文字的長度。如果長度（以 UTF-16 字元計）超過 0x7fffffff，則此屬性會被截斷為該長度。

### \[JavaScript\]

```javascript
len = document.selection.TextLength;
```

### \[VBScript\]

```vbscript
len = document.selection.TextLength
```

## 備註

長度包含換行字元。CR+LF 會計算為兩個字元。

## 範例

### \[JavaScript\]

以下範例會在狀態列上顯示選取的字元數。

```javascript
status = document.selection.TextLength + " characters";
```

## 版本

支援 EmEditor Professional 26.1 或更新版本。
