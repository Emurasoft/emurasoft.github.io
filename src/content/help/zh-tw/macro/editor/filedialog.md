# FileDialog 方法 (Editor 物件)

顯示一個「開啟」或「另存新檔」對話方塊，讓使用者指定磁碟機、目錄以及要開啟的檔案名。

### \[JavaScript\]

```javascript
strFileName = editor.FileDialog( nType [, nFlags [, strTitle [, strFilter [, nDefFilterIndex [, strDefPath [, strDefFolder [, strDefExt ]]]]]]] );
```

### \[VBScript\]

```vbscript
strFileName = editor.FileDialog( nType [, nFlags [, strTitle [, strFilter [, nDefFilterIndex [, strDefPath [, strDefFolder [, strDefExt ]]]]]]] )
```

## 參數

`nType`

指定下列值之一:

|     |     |
| --- | --- |
| eeFileDialogOpen | 建立一個「開啟」對話方塊。 |
| eeFileDialogSaveAs | 建立一個「另存新檔」對話方塊。 |

`nFlags`

選用。指定一個下列值的組合。

|     |     |
| --- | --- |
| eeFileDialogCreatePrompt | 如果使用者指定一個不存在的檔案，這個旗標會彈出一個對話方塊詢問使用者是否允許建立該檔案。 |
| eeFileDialogDontAddToRecent | 防止系統新增一個連結到檔案系統目錄上被選取的檔案中，該檔案系統目錄包含使用者最近使用的文件。 |
| eeFileDialogFileMustExist | 指定使用者只能輸入已存在檔案的檔案名在 **檔案名稱** 輸入欄位。如果指定了該旗標而使用者輸入了一個無效的名稱，對話方塊會顯示一條警告訊息。如果指定了該旗標，eeFileDialogPathMustExist 也會被用到。 |
| eeFileDialogNoChangeDir | 把目前目錄還原到它初始值如果使用者在搜尋檔案時更改了該目錄。 |
| eeFileDialogNoDereferenceLinks | 引導對話方塊返回所選擇的捷徑 (.LNK) 檔案的路徑和檔案名。若不指定任何值，則對話方塊返回由該捷徑引用的檔案的路徑和檔案名。 |
| eeFileDialogNoNetworkButton | 隱藏並停用 **網路** 按鈕。 |
| eeFileDialogNoReadOnlyReturn | 指定被返回的檔案沒有 **唯讀** 核取方塊並且不在防寫目錄中。 |
| eeFileDialogNoTestFileCreate | 指定在對話方塊關閉之前不建立檔案。 |
| eeFileDialogNoValidate | 指定常用對話方塊允許無效字元在被返回的檔案名中。 |
| eeFileDialogOverwritePrompt | 讓 **另存新檔** 對話方塊產生一個訊息方塊如果被選取的檔案已存在。 |
| eeFileDialogPathMustExist | 指定使用者能輸入僅有效的路徑以及檔案名。 |
| eeFileDialogShareAware | 指定如果由於網路共享衝突導致函式失敗，忽略錯誤並且對話方塊會返回選擇的檔案名。 |

`strTitle`

選用。指定對話方塊的標題。如果這是一個空的字串，會使用預設的標題 (**開啟** 或 **另存新檔**) 。

`strFilter`

選用。指定篩選。字串必須是以下格式:

"Text Files\|\*.txt\|All Files\|\*.\*\|\|"

如果這是一個空字串，不使用篩選。該字串最長可為 259 個字元。

`nDefFilterIndex`

選用。指定最初選擇的篩選的以 1 為基準的索引。

`strDefPath`

選用。指定最初選擇的路徑。

`strDefFolder`

選用。指定最初選擇的資料夾。

`strDefExt`

選用。指定預設檔案副檔名。

## 返回值

如果成功，返回被選取檔案的完整路徑以及名稱。返回一個空字串如果使用者選擇了 **取消** 按鈕。

## 範例

### \[JavaScript\]

以下範例會讓使用者選擇文字檔案，並開啟該檔案。

```javascript
strFile = editor.FileDialog( eeFileDialogOpen, eeFileDialogFileMustExist, "", "Text Files|*.txt|All Files|*.*||" );
if( strFile != "" ) {
	editor.OpenFile( strFile );
}
```

## 版本

支援 EmEditor 8.00 或之後的版本。
