# Track 方法 (PopupMenu 對象)

顯示快顯功能表，檢索所選功能表項的識別項。

### \[JavaScript\]

```javascript
id = popupmenu.Track( flags );
```

### \[VBScript\]

```vbscript
id = popupmenu.Track( flags )
```

## 參數

`flags`

指定菜單要顯示的位置。能指定下列值。如果不指定，彈出菜單會在當前光標位置處顯示。

|     |     |
| --- | --- |
| eePosMouse | 在當前鼠標指針位置處顯示彈出菜單。 |

## 返回值

返回所選功能表項目的識別項；如果未選擇任何項目，則返回 0。

## 版本

支持 EmEditor 5.00 或之後的版本。
