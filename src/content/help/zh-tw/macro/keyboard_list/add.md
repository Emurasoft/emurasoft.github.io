# Add 方法 (KeyboardList 集合)

新增一個項目。

### \[JavaScript\]

```javascript
list.Add( nKey, nFlags, nCommand );
```

### \[VBScript\]

```vbscript
list.Add nKey, nFlags, nCommand
```

## 參數

`nKey`

指定要新增的項目的按鍵。

`nFlags`

從如下值中指定一個組合。

|     |     |
| --- | --- |
| eeVirtualKey | 指定物件的 Key 成員是一個虛擬鍵代碼。如果這個旗標沒有指定，那麼物件的 Key 成員被假定為指定一個字元代碼。 |
| eeShift | 指定按下快速鍵時必須同時按下 SHIFT 鍵。 |
| eeCtrl | 指定按下快速鍵時必須同時按下 CTRL 鍵。 |
| eeAlt | 指定按下快速鍵時必須同時按下 ALT 鍵。 |

`nCommand`

指定要新增的項目的命令 ID。

## 備註

如果已存在具有相同按鍵和旗標的項目，此方法會變更該項目的命令，而不是新增項目。

## 版本

支援 EmEditor 7.00 或之後的版本。
