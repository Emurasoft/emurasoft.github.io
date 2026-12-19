# 使用命令列選項

命令列選項能在「開始」功能表中的「執行」對話方塊中或一個命令提示符視窗中被指定。在 Mac 上，相同的選項可搭配終端機中的 `emeditor` 命令使用；請參見[在終端機中使用 emeditor 命令](../mac/mac_commandline)。

## 語法

### 開啟一個或多個檔案

```
[/sp] "File1" "File2" "File3" ... [/r] [/fh] [/nr] [/l LineNumber] [/cl ColumnNumber] [/tail] [/cp encoding] [/c "Config"] [/mf "MacroPath"]
```

### 新增一個檔案

```
[/sp] [/cd] [/c "Config"] [/mf "MacroPath"]
```

### 新增一個檔案並貼上

```
[/sp] /i [/cd] [/c "Config"] [/mf "MacroPath"]
```

### 新增一個檔案並貼為引文

```
[/sp] /iq [/cd] [/c "Config"] [/mf "MacroPath"]
```

### 新增一個檔案，貼為引文並換行

```
[/sp] /iqr [/cd] [/c "Config"] [/mf "MacroPath"]
```

### 顯示系統匣圖示

```
/ti
```

### 列印一個檔案

```
[/sp] "File" /p [/nr] [/cp encoding]
```

### 比較兩個檔案

```
/cmp "File1" "File2"
```

### 轉換一個檔案編碼

```
[/sp] "SrcFile" [/nr] [/cp EncodingToOpen] [/c "Config"] /cps EncodingToSave [/ss+] [/scrlf] /sa "DestFile"
```

如果不用 Unicode 簽名 (BOM) 儲存，請用 /ss- 而不是 /ss+。/cps 和 /sa 都是必需的；如果沒有指定，檔案只會被開啟而不會被轉換。一次只能轉換一個檔案。

### 顯示「多檔尋找」對話方塊

```
/fd
```

### 顯示「多檔取代」對話方塊

```
/rd
```

### 多檔尋找

```
/fc "FindWhat" [/fr] [/fw] [/x] [/fn] [/fu "FilesToIgnore"] [/cp encoding] "path"
```

要進行不區分大小寫的搜尋，請用 /fi 而不是 /fc。

### 多檔取代

```
/fc "FindWhat" [/fr] [/fw] [/x] [/ko] [/fu "FilesToIgnore"] [/cp encoding] "path" /rw "ReplaceWith" [/bk "BackupFolder"]
```

要進行不區分大小寫的搜尋，請用 /fi 而不是 /fc。/ko 和 /bk 不能同時被指定。

### 開啟一個檔案並取代

```
"File" /rc "FindWhat" [/fw] [/x] [/cp encoding] /rw "ReplaceWith"
```

當執行「多檔取代」命令時，該命令被內部呼叫。要進行不區分大小的搜尋，用 /ri 而不是 /rc。

### 還原工作區

```
/ws
```

系統匣圖示和跳躍清單使用該命令來還原工作區。

### 儲存工作區

```
/wss
```

系統匣圖示和跳躍清單使用該命令來儲存工作區。

### 用 EmEditor 抓取文字

```
/eh
```

該命令從系統匣圖示上被呼叫，當按下在「自訂系統匣圖示」對話方塊中定義的用 EmEditor 抓取文字的快速鍵時。

### 顯示「說明」

```
/?
```

## 選項 {#commandline-options}

|     |     |
| --- | --- |
| `/?` | 顯示「說明」。 |
| `/act` | 如果 EmEditor 已經在執行，則啟用其視窗；否則啟動 EmEditor。`/act` 必須是第一個選項。如果 EmEditor 已經在執行，命令列的其餘部分將被忽略。 |
| `/bk "BackupFolder"` | 指定一個備份資料夾當多檔取代時。 |
| `/c "Config"` | 設定組態。 |
| `/ca` | 關閉所有文件。 |
| `/car` | 關閉所有文件；如果啟用了「高速啟動」選項，也關閉隱藏的視窗。 |
| `/cd` | 在「開啟」文字方塊中把目前的目錄設為預設資料夾。 |
| `/cjl` | 自訂跳躍清單。 |
| `/cl ColumnNumber` | 邏輯欄號。負數表示從行尾開始的字元數。 |
| `/clw` | 清除工作區。 |
| `/cmp` | 比較兩個檔案。必須剛好指定兩個檔案。 |
| `/cp Encoding` | 設定一個用來開啟的編碼。一個編碼可以是 [編碼常數](../../macro/const/const_encoding) 之一。可以指定帶有下列數值的組合。<br><table><tr><td>`131072`</td><td>偵測 Unicode 簽名 (BOM)。</td></tr><tr><td>`262144`</td><td>偵測 UTF-8。</td></tr><tr><td>`524288`</td><td>偵測 HTML/XML 字元集。</td></tr><tr><td>`1048576`</td><td>偵測所有編碼。</td></tr></table> |
| `/cps Encoding` | 設定用來儲存的編碼。與 /sa 一起使用。編碼可以是[編碼常數](../../macro/const/const_encoding)之一。 |
| `/csv "CSVName"` | 設定初始 CSV 模式，停用 CSV 檢測。 _CSVName_ 可以是 CSV 格式的名稱或索引號。如果指定為 0，則使用普通模式。 |
| `/di "Folder"` | 指定工作資料夾當建立一個新文件時。EmEditor 內部使用。 |
| `/eh` | 抓取文字塊內容。 |
| `/eesln "SolutionFile"` | 在專案外掛程式中開啟解決方案檔案。{{pro}} |
| `/extla Lines` | 多檔尋找時，指定在符合的行以上額外顯示的行數。請參見[「抽出選項」對話方塊](../../dlg/extract_options/index)。 |
| `/extlb Lines` | 多檔尋找時，指定在符合的行以下額外顯示的行數。 |
| `/extsep "Separator"` | 指定與 /extla 和 /extlb 一起使用的分隔符號。 |
| `/fast` | 即使檔案小於 **自訂** 對話方塊中 [**快速檢視** 頁面](../../dlg/customize/fast_view/index) 上的 **啟用快速檢視模式所需的最小檔案大小**，也以[快速檢視模式](file_fast_view)開啟檔案。 |
| `/fc "FindWhat"` | 多檔尋找 (區分大小寫) 。 |
| `/fcrlf` | 區別 CR 和 LF。與 /fc、/fi、/rc 或 /ri 一起使用。 |
| `/fd` | 顯示 [**多檔尋找** 對話方塊](../../dlg/find_in_files/index)。 |
| `/ff "FindWhat"` | 直接在開啟的文件中尋找一個字串。可以與 /mc 以及 /x 或 /xnr 搭配使用。/fw 沒有作用。 |
| `/ffmaxmd yyyy-mm-dd` | 多檔尋找或取代時，僅處理在此日期或之前修改的檔案。請在檔案路徑之後指定。 |
| `/ffminmd yyyy-mm-dd` | 多檔尋找或取代時，僅處理在此日期或之後修改的檔案。請在檔案路徑之後指定。 |
| `/fi "FindWhat"` | 多檔尋找 (不區分大小寫) 。 |
| `/fh` | 醒目提示被搜尋的字串。 |
| `/fhf` | 用上次搜尋的字串篩選。 |
| `/fn` | 僅顯示檔案名稱當多檔尋找時。 |
| `/fn2` | 多檔尋找時僅顯示符合的行。 |
| `/fn3` | 多檔尋找時僅顯示符合的字串。 |
| `/fn4` | 多檔尋找時顯示檔名、行及符合的字串。 |
| `/fn5` | 多檔尋找時顯示檔名及符合的字串。 |
| `/fn6` | 多檔尋找時顯示檔名、行及符合的行。過長的行將被截斷。 |
| `/fu "FilesToIgnore"` | 忽略下列檔案或資料夾名稱。 |
| `/fr` | 在子資料夾中搜尋當進行多檔尋找時 (與/fc 或 /fi 一起用) 。 |
| `/fw` | 僅搜尋單字 |
| `/fzy` | 使用[模糊比對](../../dlg/fuzzy_options/index)。與 /fc、/fi、/rc 或 /ri 一起使用。 |
| `/gcf` | 多檔尋找時，計算結果中的常用字串。與 /fn2 或 /fn3 一起使用。如果指定了 /uob，則沒有作用。 |
| `/gib` | 多檔尋找或取代時忽略二進位檔案。 |
| `/hide` | 當啟用「高速啟動」選項時，將 EmEditor 作為隱藏的視窗執行。{{pro}} |
| `/i` | 從剪貼簿上貼上一個文字字串。 |
| `/ims` | 將檔案作為無標題的新文件開啟，並刪除該檔案。系統匣圖示的[**顯示最後一則訊息** 命令](../../cmd/view/show_last_message)使用此選項。 |
| `/ipi` | 重新整理外掛程式清單。從外掛程式安裝程式中使用。 |
| `/iq` | 從剪貼簿上貼上一個文字字串為引用文字。 |
| `/iqr` | 從剪貼簿上貼上一個文字字串為引用文字並換行。 |
| `/ko` | 保持修改的檔案開啟當多檔取代時。 |
| `/l LineNumber` | 把游標移到邏輯行的行號處。負數表示從檔案底部開始的行數。 |
| `/layout "Layout"` | 使用指定的版面配置。 |
| `/max limit` | 當符合數達到此數量時停止多檔尋找或取代。 |
| `/mc` | 符合大小寫當 /ff 被用來尋找一個字串時。 |
| `/mcp` | 執行 [EmEditor MCP 伺服器](../mcp/index)，讓 AI 應用程式能夠操作 EmEditor。`/mcp` 必須是第一個選項。詳細資訊請參見範例。{{pro}} |
| `/mf` | 指定一個要執行的巨集檔案。{{pro}} |
| `/n` | 總是作為一個新檔案開始。 |
| `/ncp` | 隱藏 "指定的檔案不存在。要開啟一個新檔案嗎？" 的提示訊息當一個指定的檔案無法找到時。<br> 此選項不適用於從工作區恢復檔案。 |
| `/ne` | 指定停用由事件觸發的巨集。 |
| `/ng` | 總是建立一個新的群組視窗。 |
| `/notmp` | 不使用磁碟式模式開啟檔案。 |
| `/nr` | 不新增檔案路徑到最近檔案清單中。 |
| `/od` | 顯示「開啟」對話方塊來選擇要開啟的檔案。 |
| `/ol "licenseFilePath"` | 使用[離線授權](../offline_registration/index)來註冊 EmEditor。`licenseFilePath` 是授權檔案的路徑。對於桌面安裝，授權資訊寫入 `HKEY_CURRENT_USER`；對於可攜式版本，授權資訊寫入 `eeCommon.ini`。 |
| `/ola "licenseFilePath"` | 使用[離線授權](../offline_registration/index)來註冊 EmEditor。 `licenseFilePath` 是授權檔案的路徑。授權資訊寫入 `HKEY_LOCAL_MACHINE`，這需要系統管理員權限。 |
| `/p` | 列印檔案。一次只能列印一個檔案。 |
| `/pos left top right bottom` | 用四個整數指定視窗位置 (左，頂，右，底) 。 |
| `/r` | 唯讀模式。 |
| `/rboost` | 多檔尋找或取代時，使用 Boost.Regex 作為規則運算式引擎。與 /x 一起使用。 |
| `/rc "FindWhat"` | 在開啟的檔案中取代 (區分大小寫)。與 /rw 一起使用。 |
| `/rd` | 顯示 [**多檔取代** 對話方塊](../../dlg/replace_in_files/index)。 |
| `/regemail "email"` | 指定註冊用的電子郵件地址。 |
| `/register` | 以電腦為單位註冊 EmEditor。詳細資訊請參見範例。 |
| `/registerrenew` | 更新以電腦為單位的註冊及其裝置權杖。詳細資訊請參見範例。 |
| `/regkey "regKey"` | 指定註冊用的註冊金鑰。 |
| `/reglabel "label"` | 指定註冊用的裝置標籤。 |
| `/regname "name"` | 指定註冊用的授權使用者名稱。 |
| `/rh` | 把 HTML 檔案開啟為唯讀。內部使用。 |
| `/ri "FindWhat"` | 在開啟的檔案中取代 (不區分大小寫)。與 /rw 一起使用。 |
| `/ronigmo` | 多檔尋找或取代時，使用 Onigmo 作為規則運算式引擎。與 /x 一起使用。 |
| `/rr` | 在資料夾中以遞歸方式開啟檔案。 |
| `/rw` | 指定要用來取代的字串。 |
| `/sa "DestFile"` | 指定轉換編碼後要儲存為的檔案名稱。與 /cps 一起使用。一次只能轉換一個檔案。 |
| `/sca` | 儲存並關閉所有開啟的文件。 |
| `/scrlf` | 在轉換編碼後用 CR+LF 作為換行方式來儲存檔案。與 /cps 和 /sa 一起使用。 |
| `/scr` | 在轉換編碼後用僅 CR 作為換行方式來儲存檔案。與 /cps 和 /sa 一起使用。 |
| `/slf` | 在轉換編碼後用僅 LF 作為換行方式來儲存檔案。與 /cps 和 /sa 一起使用。 |
| `/sp` | 指定執行一個獨立於其他 EmEditor 視窗的新處理程序。`/sp` 必須是第一個選項，否則將被忽略。當另一個應用程式需要啟動新的 EmEditor 視窗，並透過監控處理程序結束來偵測檔案修改時，此選項很有用。但是，如果指定此選項，包括標籤操作在內的一些功能將被停用，並且不在支援範圍內。 |
| `/ss+` | 在轉換編碼後儲存帶有 Unicode 簽名 (BOM) 的檔案。與 /cps 和 /sa 一起使用。 |
| `/ss-` | 在轉換編碼後儲存不帶 Unicode 簽名 (BOM) 的檔案。與 /cps 和 /sa 一起使用。 |
| `/tail` | 以[快速檢視模式](file_fast_view)開啟檔案，並把游標移到檔案的最後一行，與 `/fast /l -1` 相同。即使仍在為行的位置建立索引，也會立即顯示檔案的結尾。如果指定了 `/tail`，將忽略 `/l`。可以用 `/cl` 指定欄號。 |
| `/ti` | 顯示系統匣圖示。 |
| `/unregister` | 取消以電腦為單位及以使用者為單位的 EmEditor 註冊。詳細資訊請參見範例。 |
| `/uob` | 用匯出欄來顯示多檔尋找的結果。 |
| `/usetmp` | 無論檔案大小，都使用磁碟式模式開啟檔案。 |
| `/x` | 用規則運算式尋找或多檔尋找。 |
| `/xnr` | 使用數字範圍運算式多檔尋找或尋找。 |
| `/ws` | 還原工作區。 |
| `/wsf "WorkspaceFile"` | 還原指定的工作區。 |
| `/wss` | 儲存目前虛擬桌面的工作區。 |
| `/wsse` | 儲存所有虛擬桌面的工作區。 |
| `/wssef "WorkspaceFile"` | 將所有虛擬桌面的工作區儲存到指定的檔案。 |
| `/wssf "WorkspaceFile"` | 將目前虛擬桌面的工作區儲存到指定的檔案。 |

## 範例

### `/rr`

```
/rr *.htm
```

開啟所有 .htm 檔案包括所有子資料夾。

### `/p`

```
/p "filename"
```

列印 filename 檔案。

### `/r`

```
/r "filename"
```

用唯讀模式開啟 filename 檔案。

### `/c`

```
/c "Text" "filename"
```

用 Text 組態（預設組態）開啟 filename 檔案。

### `/l`

```
/l 123 "filename"
```

開啟 filename 檔案，跳到第 123 行並顯示。

```
/l -1 "filename"
```

開啟 filename 檔案，跳到最後一行並顯示。

```
/tail "filename"
```

以快速檢視模式開啟 filename 檔案，跳到最後一行並顯示。即使仍在為行的位置建立索引，也會立即顯示檔案的結尾。

### `/ff`

```
/ff "what" /mc "filename"
```

開啟 filename 檔案，並區分大小寫尋找 what。

```
/fh
```

醒目提示最後一次搜尋的字串。

### `/ti`

```
/ti
```

作為一個系統匣圖示開啟。

### `/fi`

```
/fi "ABC" "c:\Temp\*.txt"
```

在 c:\\Temp 資料夾中從所有副檔名為 .txt 的檔案中搜尋字串 ABC，並忽略大小寫。

```
/fi "abc" /fr /fw /fn /fu "_*;*.bak" /cp 65536 "c:\test\*.htm;*.txt"
```

在 c:\\test 資料夾中從所有副檔名為 .htm 以及 .txt 的檔案中搜尋字串 abc，並忽略大小寫。另外，該命令的附加條件有搜尋子資料夾，只搜尋字詞，僅顯示檔案名，忽略檔案或資料夾名稱與 "\_\*;\*.bak" 符合，並使用系統預設編碼。

### `/fc`

```
/fc "[a-e]" /fr /x /fu "_*;*.bak" /cp 65536 "c:\test\*.htm;*.txt"
```

在 c:\\test 資料夾中從所有副檔名為 .htm 以及 .txt 的檔案中搜尋與規則運算式 \[a-e\] 符合的文字，並且大小寫需符合。另外，該命令的附加條件有搜尋子資料夾，忽略檔案或資料夾名稱與 "\_\*;\*.bak" 符合，並使用系統預設編碼。

```
"c:\test\utf16.txt" /cp 65537 /cps 65001 /ss- /sa "c:\test\utf8.txt" /scrlf
```

不用 Unicode 簽名，把一個 UTF-16LE 檔案，c:\\test\\utf16.txt，轉換為 UTF-8，並儲存為 c:\\test\\utf8.txt。換行方式被轉換為 CR+LF。

### `/layout`

```
/layout "焦點模式"
```

使用「焦點模式」版面配置。

### `/mcp`

```
/mcp
```

AI 應用程式執行此命令來連線到 EmEditor。此命令不會開啟 EmEditor 視窗，也不適合在命令提示字元視窗中直接輸入使用。

若要將伺服器新增到 AI 應用程式，請選擇 STDIO 類型，將命令設為 `EmEditor.exe` 的完整路徑，並將引數設為 `/mcp`。對於 Microsoft Store、`.appinstaller` 和 `.msix` 版本，請將命令設為 `%LOCALAPPDATA%\Microsoft\WindowsApps\emeditor.exe`。

在 Mac 上，請將命令設為 `/Applications/EmEditor.app/Contents/MacOS/EmEditor`。這需要 EmEditor for Mac v26.5.1 或更新版本。

必須在 EmEditor 中開啟 **啟用 AI** 和 **啟用 MCP 伺服器**。請參閱 [EmEditor MCP 伺服器](../mcp/index)。

### `/register`

```
/register /regname "Your Name" /regkey "Registration Key" /reglabel "Device label" /regemail "example@example.com"
```

此命令以電腦為單位註冊 EmEditor。這可讓同一台 Windows 電腦上的所有使用者使用相同的授權。若只要為目前的使用者註冊，請使用[「註冊產品」對話方塊](../../dlg/regist/index)。

對於可攜式版本和市集版本的安裝，此命令會傳回錯誤，因為它們無法修改本機電腦的登錄項目。當另一個 EmEditor.exe 處理程序正在執行時，不能使用此命令。

`/register` 命令需要 `/regname`、`/regkey` 和 `/regemail` 參數。`/reglabel` 可以省略。註冊名稱不會傳送至服務，但會為電腦上的所有使用者儲存在登錄中。有關註冊欄位的詳細資訊，請參見[「註冊產品」對話方塊](../../dlg/regist/index)。

此命令會呼叫 `support.emeditor.com` 上的 API 來註冊 EmEditor。如果 EmEditor 已經註冊，則在新的註冊成功後，先前的裝置會被取消註冊；如果授權已達到裝置數量上限，則會先取消註冊先前的裝置。最後，此命令會顯示 UAC 提示，以便將裝置資料儲存至 `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common`。

如果在註冊期間發生錯誤，此命令會將錯誤訊息寫入 stderr。無論先前嘗試的結果如何，您都可以使用相同的註冊金鑰再次執行此命令，因為使用相同的註冊金鑰多次執行此命令最多只會建立一個已註冊的裝置。

以電腦為單位的註冊有效期為一年，或直到裝置被取消註冊為止。請在到期之前使用 `/registerrenew` 更新。

### `/registerrenew`

```
/registerrenew
```

此命令會更新由 `/register` 建立的以電腦為單位的註冊。它不接受任何參數。它不能與 `/register` 或 `/unregister` 一起使用，並且當另一個 EmEditor.exe 處理程序正在執行時不能使用。

EmEditor 會自動更新以使用者為單位的註冊，但以電腦為單位的註冊需要寫入 `HKLM`，因此不會自動更新。執行 `/registerrenew` 時，EmEditor 會驗證裝置，取得新的裝置權杖，然後顯示 UAC 提示，以便將權杖儲存至 `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common`。如果發生錯誤，此命令會將錯誤訊息寫入 stderr。

對於可攜式版本和市集版本的安裝，此命令會傳回錯誤。如果電腦沒有以電腦為單位註冊，它也會傳回錯誤；請先使用 `/register` 註冊。

### `/unregister`

```
/unregister
```

此命令會取消 EmEditor 的註冊。它與 `/register` 相對應，且不接受任何參數。它不能與 `/register` 或 `/registerrenew` 一起使用。當另一個 EmEditor.exe 處理程序正在執行時，不能使用此命令。

此命令會在 `support.emeditor.com` 上取消為目前使用者註冊的裝置和以電腦為單位註冊的裝置，然後從登錄中刪除註冊資料。如果 EmEditor 是以電腦為單位註冊的，它會顯示 UAC 提示，以便從 `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common` 刪除裝置資料。它還會刪除由 `/ol` 和 `/ola` 建立的離線授權項目。與[「註冊資訊」對話方塊](../../dlg/registration_info/index)的 **取消註冊** 按鈕不同，此命令不會要求確認。

對於可攜式版本和市集版本的安裝，此命令會傳回錯誤。如果發生錯誤，此命令會將錯誤訊息寫入 stderr。

## 提示

- 在檔案中搜尋的字串必須跟在 /fc 或 /fi 之後。
- 如果不指定任何選項，被選取的檔案只會被開啟。
- 如果 /c 沒有被指定，並且與某個組態相關聯的副檔名相同，那麼會用該組態開啟檔案。
- 如果指定的是資料夾名稱而不是檔案名稱，EmEditor 會用「開啟」對話方塊顯示該資料夾。如果同時指定 /rr，則會開啟該資料夾及其子資料夾中的所有檔案。
- 檔案名稱中可以使用萬用字元（\* 和 ?）。若要包括子資料夾，請使用 /rr。
- /sp、/act 和 /mcp 必須是命令列中的第一個選項。
- 命令列選項區分大小寫。例如 /r 無法被識別如果寫作 /R 的話。
- 從命令列在檔案中搜尋時，除非指定 /x 或 /xnr，否則會使用逸出序列。/ff 不使用逸出序列。
- 可以使用連字號（-）代替斜線（/）。例如，可以使用 -sp 代替 /sp。
- 要將 EmEditor 設定為 Git 的預設文字編輯器，請開啟 Git Bash 並鍵入：git config --global core.editor "emeditor.exe -sp"。
