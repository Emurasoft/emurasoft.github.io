# MsgBox 方法 (PopupMenu 物件)

根據物件提供的資訊顯示對話方塊，並檢索所選按鈕、選項按鈕或命令連結的識別碼。此方法忽略分隔項和子功能表。

### \[JavaScript\]

```javascript
id = popupmenu.MsgBox( strMessage[, strMessage2[, flags]] );
```

### \[VBScript\]

```vbscript
id = popupmenu.MsgBox( strMessage[, strMessage2[, flags]] )
```

## 參數

`strMessage`

指定要顯示的訊息。

`strMessage2`

選用。指定要在第一條訊息下方顯示的附加訊息。

`flags`

選用。指定以下值的組合。eeCommandLinks 和 eeRadioButtons 不能合用。

|     |     |
| --- | --- |
| eeCommandLinks | 指示功能表項將顯示為命令連結而不是按鈕。 |
| eeRadioButtons | 指示功能表項將顯示為選項按鈕而不是按鈕。 |
| eeHideStopMacro | 從對話方塊中隱藏停止巨集核取方塊。 |
| eeIconStop | 對話方塊中出現一個停止標誌圖示。 |
| eeIconExclamation | 對話方塊中出現一個感嘆號圖示。 |
| eeIconInformation | 對話方塊中出現一個由圓圈中的小寫字母 i 組成的圖示。 |

## 返回值

返回所選按鈕、選項按鈕或命令連結的識別碼。如果選擇了 **取消** 按鈕，或者功能表沒有項目，則返回 0。

## 備註

第一個以 eeMenuChecked 新增的項目會成為預設按鈕，或最初選取的選項按鈕。如果使用者選取了 **停止巨集** 核取方塊，巨集會停止。

## 範例

### \[JavaScript\]

```javascript
menu = CreatePopupMenu();
menu.Add( "Button 1", 1, eeMenuChecked );
menu.Add( "Button 2", 2 );
result = menu.MsgBox( "Header", "Body", eeIconInformation );
if( result != 0 ) alert( menu.GetText( result ) );
result = menu.MsgBox( "Header", "Body", eeCommandLinks | eeIconExclamation );
if( result != 0 ) alert( menu.GetText( result ) );
result = menu.MsgBox( "Header", "Body", eeRadioButtons | eeIconStop | eeHideStopMacro );
if( result != 0 ) alert( menu.GetText( result ) );
```

### \[VBScript\]

```vbscript
Set menu = CreatePopupMenu()
menu.Add "Button 1", 1, eeMenuChecked
menu.Add "Button 2", 2
result = menu.MsgBox( "Header", "Body", eeIconInformation )
If result <> 0 Then alert( menu.GetText( result ) )
result = menu.MsgBox( "Header", "Body", eeCommandLinks Or eeIconExclamation )
If result <> 0 Then alert( menu.GetText( result ) )
result = menu.MsgBox( "Header", "Body", eeRadioButtons Or eeIconStop Or eeHideStopMacro )
If result <> 0 Then alert( menu.GetText( result ) )
```

## 版本

支援 EmEditor Professional v20.9 或之後的版本。
