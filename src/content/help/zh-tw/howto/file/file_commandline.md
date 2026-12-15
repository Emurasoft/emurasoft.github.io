# 使用命令列選項

命令列選項能在「開始」功能表中的「運行」對話方塊中或一個命令提示符視窗中被指定。在 Mac 上，相同的選項可搭配終端機中的 `emeditor` 命令使用；請參見[在終端機中使用 emeditor 命令](../mac/mac_commandline)。

## 語法

### 打開一個或多個檔案

```
"File1" "File2" "File3" ... [/r] [/fh] [/nr] [/sp] [/l LineNumber] [/cl ColumnNumber] [/tail] [/cp encoding] [/c "Config"] [/mf "MacroPath"]
```

### 新增一個檔案

```
[/i] [/cd] [/sp] [/c "Config"] [/mf "MacroPath"]
```

### 新增一個檔案並貼上

```
[/i] [/cd] [/sp] [/c "Config"] [/mf "MacroPath"]
```

### 新增一個檔案並貼為引文

```
[/iq] [/i] [/cd] [/sp] [/c "Config"] [/mf "MacroPath"]
```

### 新增一個檔案，貼為引文並換行

```
[/iqr] [/cd] [/sp] [/c "Config"] [/mf "MacroPath"]
```

### 顯示系統匣圖示

```
/ti
```

### 列印一個檔案

```
"File" /p [/nr] [/sp] [/cp encoding]
```

### 比較兩個檔案

```
/cmp "File1" "File2"
```

### 轉換一個檔案編碼

```
"SrcFile" [/nr] [/sp] [/cp EncodingToOpen] [/c "Config"] /cps EncodingToSave /ss+ /sa "DestFile"
```

如果不用 Unicode 簽名 (BOM) 儲存，用 /ss- 而不是 /ss+.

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

當點擊在「多檔尋找」對話方塊中的「尋找」按鈕時，該命令被內部調用。要進行不區分大小的搜尋，用 /fi 而不是 /fc。

### 多檔取代

```
/fc "FindWhat" [/fr] [/fw] [/x] [/ko] [/fu "FilesToIgnore"] [/cp encoding] "path" /rw "ReplaceWith" [/bk "BackupFolder"]
```

當點擊在「多檔取代」對話方塊中的「取代全部」按鈕時，該命令被內部調用。要進行不區分大小的搜尋，用 /fi 而不是 /fc。/ko 和 /bk 不能同時被指定。

### 打開一個檔案並取代

```
"File" /rc "FindWhat" [/fw] [/x] [/cp encoding] /rw "ReplaceWith"
```

當執行「多檔取代」命令時，該命令被內部調用。要進行不區分大小的搜尋，用 /ri 而不是 /rc。

### 還原工作區

```
/ws
```

該命令被內部調用當選擇「還原工作區」命令時。

### 儲存工作區

```
/wss
```

該命令被內部調用當選擇「儲存工作區」命令時。

### 用 EmEditor 抓取文字

```
/eh
```

該命令從系統匣圖示上被調用，當按下在「自訂系統匣圖示」對話方塊中定義的用 EmEditor 抓取文字的快速鍵時。

### 顯示「說明」

```
/?
```

## 選項 {#commandline-options}

|     |     |
| --- | --- |
| `/?` | 顯示「說明」。 |
| `/act` | 激活 EmEditor 如果它已經在運行，或啟動 EmEditor，如果它還沒有運行。 |
| `/bk "BackupFolder"` | 指定一個備份資料夾當多檔取代時。 |
| `/c "Config"` | 設定組態。 |
| `/ca` | 關閉所有文檔。 |
| `/car` | 關閉所有文檔包括隱藏的視窗如果 "快速開始" 選項被啟用。 |
| `/cd` | 在「打開」文字方塊中把目前的目錄設為預設資料夾。 |
| `/cjl` | 自訂在 Windows 7 或之後版本中的跳轉清單。 |
| `/cl ColumnNumber` | 邏輯欄號。負數表示從行尾開始的字元數。 |
| `/clw` | 清除工作去。 |
| `/cmp` | 比較兩個檔案。 |
| `/cp Encoding` | 設定一個用來打開的編碼。一個編碼可以是 [編碼常數](../../macro/const/const_encoding) 之一。可以指定帶有下列數值的組合。<br><table><tr><td>`131072`</td><td>偵測 Unicode 簽名 (BOM)。</td></tr><tr><td>`262144`</td><td>偵測 UTF-8。</td></tr><tr><td>`524288`</td><td>偵測 HTML/XML 字元集。</td></tr><tr><td>`1048576`</td><td>偵測所有編碼。</td></tr></table> |
| `/cps Encoding` | 設定一個用來打開的編碼。一個編碼可以是 [編碼常數](../../macro/const/const_encoding) 之一。 |
| `/csv "CSVName"` | 設定初始 CSV 模式，停用 CSV 檢測。 _CSVName_ 可以是 CSV 格式的名稱或索引號。如果指定為 0，則使用普通模式。 |
| `/di "Folder"` | 指定工作資料夾當創建一個新文檔時。EmEditor 內部使用。 |
| `/eh` | 抓取文字塊內容。 |
| `/fast` | 即使檔案小於 **自訂** 對話方塊中 [**快速檢視** 頁面](../../dlg/customize/fast_view/index) 上的 **啟用快速檢視模式所需的最小檔案大小**，也以[快速檢視模式](file_fast_view)開啟檔案。 |
| `/fc "FindWhat"` | 多檔尋找 (區分大小寫) 。 |
| `/fd` | 顯示 [**多檔尋找** 對話方塊](../../dlg/find_in_files/index)。 |
| `/ff "FindWhat"` | 直接在打開的文檔中尋找一個字串。可以與 /mc 或 /x 聯合使用。 |
| `/fi "FindWhat"` | 多檔尋找 (不區分大小寫) 。 |
| `/fh` | 亮顯被搜尋的字串。 |
| `/fhf` | 用上次搜尋的字串篩選。 |
| `/fn` | 僅顯示檔案名稱當多檔尋找時。 |
| `/fu "FilesToIgnore"` | 忽略下列檔案或資料夾名稱。 |
| `/fr` | 在子資料夾中搜尋當進行多檔尋找時 (與/fc 或 /fi 一起用) 。 |
| `/fw` | 僅搜尋單字 |
| `/hide` | 把 EmEditor 作為一個隱藏的視窗運行當 "快速開始" 選項被啟用時。 |
| `/i` | 從剪貼簿上貼上一個文字字串。 |
| `/ims` | 將檔案作為無標題的新文件開啟，並刪除該檔案。系統匣圖示的[**顯示最後一則訊息** 命令](../../cmd/view/show_last_message)使用此選項。 |
| `/ipi` | 重新整理外掛程式清單。從外掛程式安裝程式中使用。 |
| `/iq` | 從剪貼簿上貼上一個文字字串為引用文字。 |
| `/iqr` | 從剪貼簿上貼上一個文字字串為引用文字並換行。 |
| `/ko` | 保持修改的檔案打開當多檔取代時。 |
| `/l LineNumber` | 把游標移到邏輯行的行號處。負數表示從檔案底部開始的行數。 |
| `/layout "Layout"` | 使用指定的版面配置。 |
| `/max limit` | 當符合數達到此數量時停止多檔尋找或取代。 |
| `/mc` | 符合大小寫當 /ff 被用來尋找一個字串時。 |
| `/mf` | 指定一個要運行的巨集檔案。 |
| `/n` | 總是作為一個新檔案開始。 |
| `/ncp` | 隱藏 "指定的檔案不存在。要打開一個新檔案嗎？" 的提示消息當一個指定的檔案無法找到時。<br> 此選項不適用於從工作區恢復檔案。 |
| `/ne` | 指定停用由事件觸發的巨集。 |
| `/ng` | 總是建立一個新的群組視窗。 |
| `/nr` | 不添加檔案路徑到最近檔案清單中。 |
| `/od` | 顯示「打開」對話方塊來選擇要打開的檔案。 |
| `/ol "licenseFilePath"` | 使用[離線授權](../offline_registration/index)來註冊 EmEditor。`licenseFilePath` 是授權檔案的路徑。對於桌面安裝，授權信息寫入 `HKEY_CURRENT_USER`；對於可攜式版本，授權信息寫入 `eeCommon.ini`。 |
| `/ola "licenseFilePath"` | 使用[離線授權](../offline_registration/index)來註冊 EmEditor。 `licenseFilePath` 是授權檔案的路徑。授權信息寫入 `HKEY_LOCAL_MACHINE`，這需要系統管理員權限。 |
| `/p` | 列印檔案。 |
| `/pos left top right bottom` | 用四個整數指定視窗位置 (左，頂，右，底) 。 |
| `/r` | 唯讀模式。 |
| `/rc "FindWhat"` | 多檔取代 (區分大小寫) 。 |
| `/rd` | 顯示 [**多檔取代** 對話方塊](../../dlg/replace_in_files/index)。 |
| `/regemail "email"` | 指定註冊用的電子郵件地址。 |
| `/register` | 以電腦為單位註冊 EmEditor。詳細資訊請參見範例。 |
| `/regkey "regKey"` | 指定註冊用的註冊金鑰。 |
| `/reglabel "label"` | 指定註冊用的裝置標籤。 |
| `/regname "name"` | 指定註冊用的授權使用者名稱。 |
| `/rh` | 把 HTML 檔案打開為唯讀。內部使用。 |
| `/ri "FindWhat"` | 多檔取代 (不區分大小寫) 。 |
| `/rr` | 在資料夾中以遞歸方式打開檔案。 |
| `/rw` | 指定要用來取代的字串。 |
| `/sa "DestFile"` | 在轉換編碼後指定一個要儲存為的檔案名稱。 |
| `/sca` | 儲存並關閉所有打開的文檔。 |
| `/scrlf` | 在轉換編碼後用 CR+LF 作為換行方式來儲存檔案。 |
| `/scr` | 在轉換編碼後用僅 CR 作為換行方式來儲存檔案。 |
| `/slf` | 在轉換編碼後用僅 LF 作為換行方式來儲存檔案。 |
| `/sp` | 指定要在其他 EmEditor 視窗中運行一個新的單獨進程。這個選項適用於由於應用程式必須監控進程終止來偵測檔案修改，因此必須從另一個應用程式中啟動一個新的 EmEditor 視窗。如果該選項被指定，一些包括頁面操作在內的功能將被停用，並且會喪失支持。 |
| `/ss+` | 用一個 Unicode 簽名 (BOM) 儲存檔案在在轉換編碼之後。 |
| `/ss-` | 不用一個 Unicode 簽名 (BOM) 儲存檔案在在轉換編碼之後。 |
| `/tail` | 以[快速檢視模式](file_fast_view)開啟檔案，並把游標移到檔案的最後一行，與 `/fast /l -1` 相同。即使仍在為行的位置建立索引，也會立即顯示檔案的結尾。如果指定了 `/tail`，將忽略 `/l`。可以用 `/cl` 指定欄號。 |
| `/ti` | 顯示系統匣圖示。 |
| `/unregister` | 取消以電腦為單位及以使用者為單位的 EmEditor 註冊。詳細資訊請參見範例。 |
| `/uob` | 用匯出欄來顯示多檔尋找的結果。 |
| `/x` | 用規則運算式尋找或多檔尋找。 |
| `/xnr` | 使用數字範圍運算式多檔尋找或尋找。 |
| `/ws` | 還原工作區。 |
| `/wss` | 儲存工作區。 |

## 範例

### `/rr`

```
/rr *.htm
```

打開所有 .htm 檔案包括所有子資料夾。

### `/p`

```
/p "filename"
```

匯出檔案名稱。

### `/r`

```
/r "filename"
```

用唯讀模式打開 filename 檔案。

### `/c`

```
/c "Text" "filename"
```

用 Text 組態（預設組態）打開 filename 檔案。

### `/l`

```
/l 123 "filename"
```

打開 filename 檔案，跳到第 123 行並顯示。

```
/l -1 "filename"
```

打開 filename 檔案，跳到最後一行並顯示。

```
/tail "filename"
```

以快速檢視模式打開 filename 檔案，跳到最後一行並顯示。即使仍在為行的位置建立索引，也會立即顯示檔案的結尾。

### `/ff`

```
/ff "what" /mc "filename"
```

打開 filename 檔案，並尋找符合的大小寫。

```
/fh
```

亮顯最後一次搜尋的字串。

### `/ti`

```
/ti
```

作為一個系統匣圖示打開。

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

### `/register`

```
/register /regname "Your Name" /regkey "Registration Key" /reglabel "Device label" /regemail "example@example.com"
```

此命令以電腦為單位註冊 EmEditor。這可讓同一台 Windows 電腦上的所有使用者使用相同的授權。若只要為目前的使用者註冊，請使用[「註冊產品」對話方塊](../../dlg/regist/index)。

對於可攜式版本和市集版本的安裝，此命令會傳回錯誤，因為它們無法修改本機電腦的登錄項目。

`/register` 命令需要 `/regname`、`/regkey` 和 `/regemail` 參數。`/reglabel` 可以省略。註冊名稱不會傳送至服務，但會為電腦上的所有使用者儲存在登錄中。有關註冊欄位的詳細資訊，請參見[「註冊產品」對話方塊](../../dlg/regist/index)。

如果 EmEditor 已經註冊，此命令會先取消目前的註冊，然後呼叫 `support.emeditor.com` 上的 API 來註冊 EmEditor。最後，它會顯示 UAC 提示，以便將裝置資料儲存至 `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common`。

如果在註冊期間發生錯誤，此命令會將錯誤訊息寫入 stderr。無論先前嘗試的結果如何，您都可以使用相同的註冊金鑰再次執行此命令，因為使用相同的註冊金鑰多次執行此命令最多只會建立一個已註冊的裝置。

### `/unregister`

```
/unregister
```

此命令會取消 EmEditor 的註冊。它與 `/register` 相對應，且不接受任何參數。它不能與 `/register` 一起使用。

此命令會在 `support.emeditor.com` 上取消為目前使用者註冊的裝置和以電腦為單位註冊的裝置，然後從登錄中刪除註冊資料。如果 EmEditor 是以電腦為單位註冊的，它會顯示 UAC 提示，以便從 `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common` 刪除裝置資料。以電腦為單位的離線授權不會被刪除。與[「註冊信息」對話方塊](../../dlg/registration_info/index)的 **取消註冊** 按鈕不同，此命令不會要求確認。

對於可攜式版本和市集版本的安裝，此命令會傳回錯誤。如果發生錯誤，此命令會將錯誤訊息寫入 stderr。

## 提示

- 在檔案中搜尋的字串必須跟在 /fc 或 /fi 之後。
- 如果不指定任何選項，被選取的檔案只會被打開。
- 如果 /c 沒有被指定，並且與某個組態相關聯的副檔名相同，那么會用該組態打開檔案。
- 如果一個資料夾名稱被指定而不是一個檔案名，EmEditor 會用「打開」對話方塊顯示該資料夾。
- 命令列選項區分大小寫。例如 /r 無法被識別如果寫作 /R 的話。
- 從命令列在檔案中搜尋時，除非指定 /x 或 /xnr，否則會使用逸出序列。/ff 不使用逸出序列。
- 可以使用連字號（-）代替斜線（/）。例如，可以使用 -sp 代替 /sp。
- 要將 EmEditor 設定為 Git 的預設文字編輯器，請打開 Git Bash 並鍵入：git config --global core.editor "emeditor.exe -sp"。
