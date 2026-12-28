# ShowTip 方法 (Window 物件)

顯示工具提示。

### \[JavaScript\]

```javascript
ShowTip( strTip, flags );
```

### \[VBScript\]

```vbscript
ShowTip strTip, flags
```

## 參數

`strTip`

指定要在工具提示中顯示的文字。文字長度不能超過 3,999 個字元。該字串可包含以這種格式指定的可點選文字："\<a href="url"\>可點選文字\</a\>"。

`flags`

指定下列值之一。

|     |     |
| --- | --- |
| eeShowTipActiveString | 在滑鼠指標懸停的使用中字串處顯示工具提示。 |
| eeShowTipCurrentCaret | 在插入符號位置顯示工具提示。 |
| eeShowTipCurrentMouse | 在滑鼠指標位置顯示工具提示。 |
| eeShowTipHide | 如果已經顯示，隱藏工具提示。 |

## 範例

### \[JavaScript\]

以下範例會在游標處以工具提示顯示選取範圍中的字元數。

```javascript
ShowTip( document.selection.Text.length + " characters", eeShowTipCurrentCaret );
```

## 版本

支援 EmEditor 16.9 或之後的版本。
