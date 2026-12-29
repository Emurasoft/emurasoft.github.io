# ActiveString 屬性 (Document 物件)

檢索滑鼠指標所指位置的主動字串。

### \[JavaScript\]

```javascript
document.ActiveString;
```

### \[VBScript\]

```vbscript
document.ActiveString
```

## 備註

請在 EmEditor 針對主動字串（例如連結）執行的巨集中使用此屬性。若要將巨集指派給主動字串，請使用組態屬性的 [**連結** 頁面](../../dlg/properties/link/index)。

## 範例

### \[JavaScript\]

以下範例會以工具提示顯示主動字串的長度。

```javascript
str = document.ActiveString;
ShowTip( str.length + " characters", eeShowTipActiveString );
```

## 版本

支援 EmEditor Professional 16.9 或之後的版本。
