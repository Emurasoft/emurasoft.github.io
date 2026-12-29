# Add 方法 (KeyboardList 集合)

新增快速鍵。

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

## 範例

### \[JavaScript\]

以下範例會將 Ctrl+Shift+F11 指派給「另存新檔」命令。0x7A 是 F11 的虛擬按鍵碼，4100 是命令的 ID。

```javascript
cfg = document.Config;
cfg.Keyboard.List.Add( 0x7A, eeVirtualKey | eeCtrl | eeShift, 4100 );
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
