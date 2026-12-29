# Flags 屬性 (KeyboardItem 物件)

指定要同時按住的按鍵（例如 Ctrl 和 Shift），以及 `Key` 是否為虛擬按鍵碼。

### \[JavaScript\]

```javascript
n = item.Flags;
item.Flags = n;
```

### \[VBScript\]

```vbscript
n = item.Flags
item.Flags = n
```

## 參數

`n`

從下列值中選擇。

|     |     |
| --- | --- |
| eeVirtualKey | 指定物件的 Key 成員是一個虛擬鍵代碼。如果這個旗標沒有指定，那麼物件的 Key 成員被假定為指定一個字元代碼。 |
| eeShift | 指定按下快速鍵時必須同時按下 SHIFT 鍵。 |
| eeCtrl | 指定按下快速鍵時必須同時按下 CTRL 鍵。 |
| eeAlt | 指定按下快速鍵時必須同時按下 ALT 鍵。 |

## 版本

支援 EmEditor 7.00 或之後的版本。
