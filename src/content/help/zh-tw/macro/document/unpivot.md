# Unpivot 方法 (Document 物件)

透過壓平合併 CSV 資料將欄轉換為行。

### \[JavaScript\]

```javascript
document.Unpivot( strSelect, strAttrLabel, strValueLabel, nFooter );
```

### \[VBScript\]

```vbscript
document.Unpivot strSelect, strAttrLabel, strValueLabel, nFooter
```

## 參數

`strSelect`

指定用於選擇要取消樞紐的欄的字串。例如，"2-5"，"3-"，"1,3,5"。如果該參數為空或省略，則會體現為 "2-"。

`strAttrLabel`

指定要建立的屬性欄的標題標籤。

`strValueLabel`

指定要建立的值欄的標題標籤。

`nFooter`

指定頁腳中的行數。頁腳行不會被轉換。

## 範例

取消樞紐除第一欄之外的所有欄。最後一行被忽略。

### \[JavaScript\]

```javascript
document.Unpivot( "2-", "Attribute", "Value", 1 );
```

### \[VBScript\]

```vbscript
document.Unpivot "2-", "Attribute", "Value", 1
```

## 版本

支援 EmEditor Professional v21.4 或之後的版本。
