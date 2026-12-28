# Text 屬性（Document 物件）

檢索文件文字內容。若文字過長，該屬性會失敗。使用 V8 時，所支援的最大長度（以 UTF-16 字元計）為 0x19fffffe；否則為 0x3ffffffe。

### \[JavaScript\]

```javascript
str = document.Text;
```

### \[VBScript\]

```vbscript
str = document.Text
```

## 範例

### \[JavaScript\]

以下範例會顯示文件中的單字數。

```javascript
words = document.Text.match( /\S+/g );
alert( words ? words.length : 0 );
```

## 版本

支援 EmEditor Professional 26.3 或之後的版本。
